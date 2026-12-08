/* ==========================================================================
   CENTRAL APPLICATION STATE STORE & ROLE-BASED ACCESS CONTROL (RBAC)
   Persists live bookings, sightings, moderation decisions, island closures,
   conservation applications, notifications, and CMS edits to BOTH:
   - Local Python Backend API (/api/state -> data/db.json) when running server.py
   - Browser localStorage fallback when opened statically
   ========================================================================== */

import { ISLAND_REGIONS } from "../data/islands.js";
import { INITIAL_EXPERIENCES } from "../data/experiences.js";
import { INITIAL_SIGHTINGS } from "../data/initialSightings.js";
import { ORGANISATIONS } from "../data/organisations.js";
import { SPECIES } from "../data/species.js";
import { generateId } from "../utils/helpers.js";

const STORAGE_KEY = "andaman_wildlife_platform_state_v1";

export const USER_ROLES = {
  visitor: {
    id: "visitor",
    label: "Visitor",
    description: "Browse wildlife, public sightings, experiences, and conservation profiles.",
  },
  participant: {
    id: "participant",
    label: "Registered Participant",
    description: "Register for experiences, submit sightings, track bookings, and apply to conservation programmes.",
  },
  guide: {
    id: "guide",
    label: "Verified Guide / Organiser",
    description: "Create/manage experiences, set ecological capacities, manage participant rosters, and submit official sightings.",
  },
  conservation_partner: {
    id: "conservation_partner",
    label: "Conservation Partner",
    description: "Moderate wildlife sightings, enforce conservation area closures, and manage conservation programmes.",
  },
  admin: {
    id: "admin",
    label: "Administrator",
    description: "Full administrative access: verify organisations, moderate sightings, manage content, media, and species.",
  },
};

function createDefaultState() {
  const islandStatuses = {};
  ISLAND_REGIONS.forEach((r) => {
    islandStatuses[r.id] = {
      status: r.accessStatus,
      note: r.accessNote,
      updatedAt: "2026-11-01",
      updatedBy: "Conservation Authority Reference",
    };
  });

  const orgVerification = {};
  ORGANISATIONS.forEach((o) => {
    orgVerification[o.id] = {
      verified: o.verified,
      note: o.verificationNote,
    };
  });

  return {
    currentUser: {
      id: "usr-demo-participant",
      name: "Kavya Menon (Demo Account)",
      email: "kavya.visitor@example.org",
      role: "participant",
      signedIn: true,
    },
    usersCount: 148,
    sightings: INITIAL_SIGHTINGS,
    experiences: INITIAL_EXPERIENCES,
    islandStatuses,
    orgVerification,
    customSpecies: [],
    mediaOverrides: {},
    cmsContent: {
      heroHeadline: "THE ISLANDS BELONG TO THEIR WILDLIFE.",
      heroSubheadline: "WE ARE SIMPLY VISITORS.",
      heroIntro:
        "Discover verified wildlife sightings, learn seasonal island rhythms, and participate in small-group, conservation-first experiences across the Andaman & Nicobar Archipelago.",
      philosophyHeading: "EXPERIENCE THE ARCHIPELAGO ON WILDLIFE'S TERMS",
      philosophyBody:
        "The Andaman and Nicobar Islands are living ecosystems shaped by millions of years of isolation. Rather than chasing wildlife or crowding nesting beaches, this platform helps visitors learn from verified naturalists, observe animals that have already appeared naturally, and support the people protecting these shores.",
      discoverIntro:
        "An extraordinary world exists beneath the surface, within the forests and along the shores of these islands. Discover the species that call the Andaman & Nicobar Islands home. Learn about their habitats, understand their behaviour and explore the ecosystems that sustain them. These islands are their home. We are simply visitors.",
    },
    conservationApplications: [
      {
        applicationId: "AN-CON-4102",
        initiativeId: "demo-sea-turtle-monitoring",
        initiativeTitle: "Sea Turtle Nesting Habitat Monitoring Programme (Demo)",
        applicantName: "Kavya Menon (Demo Account)",
        email: "kavya.visitor@example.org",
        submittedAt: "2026-11-15",
        preferredPeriod: "January 2027",
        duration: "2 weeks",
        status: "Under Review",
        isDemo: true,
      },
    ],
    notifications: [
      {
        id: "NTF-101",
        date: "2026-11-19",
        category: "Conservation Advisory",
        title: "Little Andaman Nesting Sector Protection Active",
        message:
          "Sensitive coastal sectors in Little Andaman remain temporarily closed to public visitation during sea turtle monitoring season.",
        read: false,
      },
      {
        id: "NTF-102",
        date: "2026-11-18",
        category: "Sighting Verification",
        title: "Verified Marine Sighting Logged — Ritchie's Archipelago",
        message:
          "A verified guide sighting of Indo-Pacific Bottlenose Dolphins was published in generalised coastal waters.",
        read: false,
      },
    ],
  };
}

let state = createDefaultState();
const listeners = new Set();

function notifyListeners() {
  listeners.forEach((fn) => fn(state));
}

function saveLocal() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // Ignore storage quota issues
  }
}

async function syncToServer() {
  if (window.location.protocol === "file:") return;
  try {
    await fetch("/api/state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state),
    });
  } catch (e) {
    // Running without Python API backend; localStorage remains active
  }
}

function commit() {
  saveLocal();
  syncToServer();
  notifyListeners();
}

export async function initStore() {
  // 1. Load localStorage first for instant hydration
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      state = { ...createDefaultState(), ...parsed };
    }
  } catch (e) {
    state = createDefaultState();
  }

  // 2. Sync with Python JSON persistence backend if available
  if (window.location.protocol !== "file:") {
    try {
      const res = await fetch("/api/state");
      if (res.ok) {
        const remote = await res.json();
        if (remote && remote.sightings) {
          state = { ...createDefaultState(), ...remote };
          saveLocal();
        } else {
          syncToServer();
        }
      }
    } catch (e) {
      // Static mode — fine
    }
  }
  notifyListeners();
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getState() {
  return state;
}

export function getAllSpecies() {
  return [...SPECIES, ...(state.customSpecies || [])];
}

export function getIslandStatus(islandId) {
  return (
    state.islandStatuses[islandId] || {
      status: "OPEN",
      note: "",
      updatedAt: "2026-11-01",
    }
  );
}

/* ==================== RBAC PERMISSION GUARDS ==================== */

export function permissions(user = state.currentUser) {
  const role = user && user.signedIn ? user.role : "visitor";
  return {
    role,
    isSignedIn: Boolean(user && user.signedIn && role !== "visitor"),
    canBookExperience: ["participant", "guide", "conservation_partner", "admin"].includes(role),
    canSubmitSighting: ["participant", "guide", "conservation_partner", "admin"].includes(role),
    canSubmitOfficialSighting: ["guide", "conservation_partner", "admin"].includes(role),
    canManageExperiences: ["guide", "admin"].includes(role),
    canViewFullParticipantLists: ["guide", "conservation_partner", "admin"].includes(role),
    canModerateSightings: ["conservation_partner", "admin"].includes(role),
    canManageClosures: ["conservation_partner", "admin"].includes(role),
    canAccessAdmin: ["guide", "conservation_partner", "admin"].includes(role),
    isFullAdmin: role === "admin",
  };
}

/* ==================== ACCOUNT & ROLE ACTIONS ==================== */

export function setUserRole(role, customProfile = null) {
  if (!USER_ROLES[role]) return;
  const presets = {
    visitor: { id: "usr-visitor", name: "Guest Visitor", email: "", signedIn: false },
    participant: { id: "usr-demo-participant", name: "Kavya Menon (Demo Account)", email: "kavya.visitor@example.org", signedIn: true },
    guide: { id: "usr-demo-guide", name: "Dr. Meera Subramanian (Verified Guide)", email: "guide.demo@anet-partner.org", signedIn: true },
    conservation_partner: { id: "usr-demo-partner", name: "Andaman Conservation Partner", email: "partner.demo@conservation.org", signedIn: true },
    admin: { id: "usr-demo-admin", name: "Platform Administrator", email: "admin.demo@andamanwildlife.org", signedIn: true },
  };
  state = {
    ...state,
    currentUser: customProfile
      ? { ...customProfile, role, signedIn: role !== "visitor" }
      : { ...presets[role], role },
  };
  commit();
}

export function registerOrSignIn({ name, email, role = "participant" }) {
  state = {
    ...state,
    usersCount: state.usersCount + 1,
    currentUser: {
      id: generateId("USR"),
      name: name.trim(),
      email: email.trim(),
      role,
      signedIn: true,
    },
    notifications: [
      {
        id: generateId("NTF"),
        date: new Date().toISOString().slice(0, 10),
        category: "Account",
        title: `Welcome, ${name.trim()}`,
        message:
          "Your responsible wildlife observer account is active. You may now register for experiences and submit wildlife sightings.",
        read: false,
      },
      ...state.notifications,
    ],
  };
  commit();
}

export function markAllNotificationsRead() {
  state = {
    ...state,
    notifications: state.notifications.map((n) => ({ ...n, read: true })),
  };
  commit();
}

/* ==================== SIGHTINGS & MODERATION ==================== */

export function submitSighting(payload) {
  const perms = permissions();
  if (!perms.canSubmitSighting) {
    throw new Error("Sign in as a registered participant to submit a wildlife sighting.");
  }

  // Automatic location generalisation safeguard
  const island = ISLAND_REGIONS.find((r) => r.id === payload.islandId);
  const safeLocation = `${island ? island.name : "Andaman & Nicobar"} — ${payload.habitat} (Automatically Generalised)`;

  const newRecord = {
    id: generateId("SGT-2026"),
    speciesId: payload.speciesId || "unknown",
    speciesName: payload.speciesName || "Unidentified Species (Awaiting Expert ID)",
    scientificName: payload.scientificName || "Pending verification",
    mediaKey: payload.mediaKey || "homepageHero",
    uploadedImageDataUrl: payload.uploadedImageDataUrl || null,
    observedDate: payload.observedDate,
    approximateTime: payload.approximateTime || "Approximate time not specified",
    islandId: payload.islandId,
    generalisedLocation: safeLocation,
    habitat: payload.habitat,
    observer: state.currentUser.name,
    observerEmail: state.currentUser.email,
    submissionSource: perms.canSubmitOfficialSighting ? "Verified Guide / Partner" : "Community Submission",
    verificationStatus: "PENDING_REVIEW", // Always enters moderation queue first!
    recency: "RECENT",
    isDemo: false,
    notes: payload.notes,
    reviewerNotes: "Submitted to conservation review queue.",
    sourceReference: "User-submitted Wildlife Watch observation",
    lastUpdated: new Date().toISOString().slice(0, 10),
  };

  state = {
    ...state,
    sightings: [newRecord, ...state.sightings],
    notifications: [
      {
        id: generateId("NTF"),
        date: new Date().toISOString().slice(0, 10),
        category: "Sighting Submission",
        title: `Observation Received (${newRecord.id})`,
        message: `Your sighting of ${newRecord.speciesName} is marked PENDING REVIEW until verified by a conservation moderator.`,
        read: false,
      },
      ...state.notifications,
    ],
  };
  commit();
  return newRecord;
}

export function moderateSighting(sightingId, { status, generalisedLocation, reviewerNotes }) {
  if (!permissions().canModerateSightings) {
    throw new Error("Only Conservation Partners or Administrators can moderate sightings.");
  }
  let targetSpecies = "";
  state = {
    ...state,
    sightings: state.sightings.map((s) => {
      if (s.id !== sightingId) return s;
      targetSpecies = s.speciesName;
      return {
        ...s,
        verificationStatus: status || s.verificationStatus,
        generalisedLocation: generalisedLocation ? generalisedLocation.trim() : s.generalisedLocation,
        reviewerNotes: reviewerNotes || s.reviewerNotes,
        lastUpdated: new Date().toISOString().slice(0, 10),
      };
    }),
    notifications: [
      {
        id: generateId("NTF"),
        date: new Date().toISOString().slice(0, 10),
        category: "Sighting Verification",
        title: `Sighting ${sightingId} updated to ${status}`,
        message: `Observation (${targetSpecies}) moderation status changed to ${status}.`,
        read: false,
      },
      ...state.notifications,
    ],
  };
  commit();
}

/* ==================== CONSERVATION CLOSURES ==================== */

export function updateIslandAccess(islandId, status, note) {
  if (!permissions().canManageClosures) {
    throw new Error("Only Conservation Partners or Administrators may update area restrictions.");
  }
  const island = ISLAND_REGIONS.find((i) => i.id === islandId);
  state = {
    ...state,
    islandStatuses: {
      ...state.islandStatuses,
      [islandId]: {
        status,
        note: note || (island ? island.accessNote : ""),
        updatedAt: new Date().toISOString().slice(0, 10),
        updatedBy: state.currentUser.name,
      },
    },
    notifications: [
      {
        id: generateId("NTF"),
        date: new Date().toISOString().slice(0, 10),
        category: "Conservation Closure Update",
        title: `${island ? island.name : islandId} Access Status: ${status.replace("_", " ")}`,
        message: note || "Wildlife protection access status updated.",
        read: false,
      },
      ...state.notifications,
    ],
  };
  commit();
}

/* ==================== EXPERIENCE BOOKINGS & CAPACITY ==================== */

export function getExperienceCapacity(exp) {
  const confirmed = exp.initialRegistrations.filter((r) => r.status === "CONFIRMED").length;
  const waitlisted = exp.initialRegistrations.filter((r) => r.status === "WAITLISTED").length;
  const remaining = Math.max(0, exp.maxCapacity - confirmed);
  return { confirmed, waitlisted, remaining, maxCapacity: exp.maxCapacity };
}

export function bookExperience(experienceId, formData) {
  if (!permissions().canBookExperience) {
    throw new Error("Please sign in as a registered participant to complete your experience registration.");
  }
  const exp = state.experiences.find((e) => e.id === experienceId);
  if (!exp) throw new Error("Experience not found.");
  if (exp.status === "CANCELLED") throw new Error("This experience has been cancelled by the conservation organiser.");

  const { remaining } = getExperienceCapacity(exp);
  const bookingStatus = remaining > 0 ? "CONFIRMED" : "WAITLISTED";
  const regId = generateId("AN-EXP");

  const registration = {
    registrationId: regId,
    name: formData.name.trim(),
    email: formData.email.trim(),
    phone: formData.phone.trim(),
    status: bookingStatus,
    registeredAt: new Date().toISOString().slice(0, 10),
    groupAssignment: bookingStatus === "CONFIRMED" ? "Assigned on Check-in" : "Waitlist Queue",
    attendance: "EXPECTED",
    publicConsent: Boolean(formData.publicConsent),
    emergencyContact: formData.emergencyContact.trim(),
    specialRequirements: formData.specialRequirements ? formData.specialRequirements.trim() : "None",
  };

  state = {
    ...state,
    experiences: state.experiences.map((e) =>
      e.id === experienceId
        ? { ...e, initialRegistrations: [...e.initialRegistrations, registration] }
        : e
    ),
    notifications: [
      {
        id: generateId("NTF"),
        date: new Date().toISOString().slice(0, 10),
        category: bookingStatus === "CONFIRMED" ? "Booking Confirmed" : "Waitlist Notice",
        title: `${exp.title} — ${regId}`,
        message:
          bookingStatus === "CONFIRMED"
            ? `Your small-group spot is confirmed for ${exp.date} at ${exp.startTime}. Reminder: wild sightings are never guaranteed.`
            : `Capacity (${exp.maxCapacity}) is currently full. You have been placed on the waitlist and will be notified automatically if a space opens.`,
        read: false,
      },
      ...state.notifications,
    ],
  };
  commit();
  return registration;
}

export function cancelRegistration(experienceId, registrationId) {
  let expTitle = "";
  let promotedName = null;

  state = {
    ...state,
    experiences: state.experiences.map((e) => {
      if (e.id !== experienceId) return e;
      expTitle = e.title;
      const updated = e.initialRegistrations.map((r) =>
        r.registrationId === registrationId ? { ...r, status: "CANCELLED" } : r
      );
      // Automatically promote earliest waitlisted participant if a confirmed spot freed up
      const confirmedCount = updated.filter((r) => r.status === "CONFIRMED").length;
      if (confirmedCount < e.maxCapacity) {
        const nextWait = updated.find((r) => r.status === "WAITLISTED");
        if (nextWait) {
          nextWait.status = "CONFIRMED";
          nextWait.groupAssignment = "Promoted from Waitlist";
          promotedName = nextWait.name;
        }
      }
      return { ...e, initialRegistrations: updated };
    }),
    notifications: [
      {
        id: generateId("NTF"),
        date: new Date().toISOString().slice(0, 10),
        category: "Booking Cancellation",
        title: `Registration ${registrationId} Cancelled`,
        message: `Cancelled for ${expTitle}. Available group capacity has been updated automatically.${
          promotedName ? ` Waitlisted participant (${promotedName}) has been promoted.` : ""
        }`,
        read: false,
      },
      ...state.notifications,
    ],
  };
  commit();
}

export function updateExperienceAdmin(experienceId, updates) {
  if (!permissions().canManageExperiences) {
    throw new Error("Only Verified Guides or Administrators may edit experiences.");
  }
  state = {
    ...state,
    experiences: state.experiences.map((e) => (e.id === experienceId ? { ...e, ...updates } : e)),
    notifications: [
      {
        id: generateId("NTF"),
        date: new Date().toISOString().slice(0, 10),
        category: "Experience Update",
        title: `Experience Schedule / Status Updated`,
        message: updates.announcement || `Experience settings updated by ${state.currentUser.name}.`,
        read: false,
      },
      ...state.notifications,
    ],
  };
  commit();
}

/* ==================== CONSERVATION APPLICATIONS ==================== */

export function submitConservationApplication(payload) {
  const appRecord = {
    applicationId: generateId("AN-CON"),
    ...payload,
    submittedAt: new Date().toISOString().slice(0, 10),
    status: "Submitted",
    isDemo: true,
  };

  state = {
    ...state,
    conservationApplications: [appRecord, ...state.conservationApplications],
    notifications: [
      {
        id: generateId("NTF"),
        date: new Date().toISOString().slice(0, 10),
        category: "Conservation Application (Demo)",
        title: `Prototype Application Received (${appRecord.applicationId})`,
        message: `Your demonstration application for ${appRecord.initiativeTitle} has been recorded with status: Submitted.`,
        read: false,
      },
      ...state.notifications,
    ],
  };
  commit();
  return appRecord;
}

export function updateApplicationStatus(applicationId, status) {
  if (!permissions().canAccessAdmin) return;
  state = {
    ...state,
    conservationApplications: state.conservationApplications.map((a) =>
      a.applicationId === applicationId ? { ...a, status } : a
    ),
  };
  commit();
}

/* ==================== ADMIN CMS, MEDIA & ORGANISATIONS ==================== */

export function updateCmsContent(updates) {
  if (!permissions().isFullAdmin) {
    throw new Error("Administrator privileges required to update site content.");
  }
  state = {
    ...state,
    cmsContent: { ...state.cmsContent, ...updates },
  };
  commit();
}

export function updateMediaOverride(mediaKey, newSrc) {
  if (!permissions().isFullAdmin) {
    throw new Error("Administrator privileges required to update media slots.");
  }
  state = {
    ...state,
    mediaOverrides: {
      ...state.mediaOverrides,
      [mediaKey]: { src: newSrc.trim() },
    },
  };
  commit();
}

export function toggleOrganisationVerification(orgId, verified) {
  if (!permissions().isFullAdmin) {
    throw new Error("Only Administrators can assign organisation verification status.");
  }
  state = {
    ...state,
    orgVerification: {
      ...state.orgVerification,
      [orgId]: {
        ...(state.orgVerification[orgId] || {}),
        verified,
      },
    },
  };
  commit();
}

export function resetDemoData() {
  state = createDefaultState();
  commit();
}
