export const MAGNETS = {
  "local-business-lead-generation": {
    slug: "local-business-lead-generation",
    title: "Local Business Lead Generation Playbook",
    path: "/local-business-lead-generation/",
    thanksPath: "/local-business-lead-generation/thanks/",
    r2Key: "ebooks/local-business-lead-generation.pdf",
    filename: "Local-Business-Lead-Generation-Playbook-Prasad-Karwa.pdf",
  },
};

export function getMagnet(slug) {
  return MAGNETS[slug] || null;
}

export function listMagnets() {
  return Object.values(MAGNETS);
}
