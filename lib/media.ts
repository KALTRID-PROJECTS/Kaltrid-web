/**
 * Cloudinary public IDs for all site imagery.
 * Images are NOT stored in the repo's /public folder — they live in Cloudinary.
 * Source files for upload are in /assets/cloudinary and are pushed with:
 *   npm run upload:assets
 */
export const media = {
  // Architectural brand photography
  facade: { id: "kaltrid/arch-facade", alt: "Black glass architectural facade with a single curved line of silver light" },
  curve: { id: "kaltrid/arch-curve", alt: "Sweeping curved architectural form lit by a soft silver gradient" },
  fins: { id: "kaltrid/arch-fins", alt: "Precise vertical metal fins arranged in a rhythmic grid" },
  planes: { id: "kaltrid/arch-planes", alt: "Layered smoked-glass planes with luminous silver edges" },
  corner: { id: "kaltrid/arch-corner", alt: "Sharp building corner with a silver rim light against a dark sky" },
  surface: { id: "kaltrid/arch-surface", alt: "Brushed graphite surface with a diagonal sweep of light" },

  // Industry-specific monochrome photography (same obsidian & silver visual system)
  indRetail: { id: "kaltrid/ind-retail", alt: "Minimalist monochrome luxury retail showroom with dark stone plinths and silver linear lighting" },
  indFashion: { id: "kaltrid/ind-fashion", alt: "Minimalist monochrome fashion atelier with tailored garments on a matte black rail" },
  indWholesale: { id: "kaltrid/ind-wholesale", alt: "Architectural monochrome high-bay distribution warehouse with structured steel racking" },
  indHealthcare: { id: "kaltrid/ind-healthcare", alt: "Modern minimalist monochrome medical clinic corridor with frosted architectural glass and silver light" },
  indEducation: { id: "kaltrid/arch-fins", alt: "Architectural vertical louvres in structured monochrome light for education systems" },
  indRealestate: { id: "kaltrid/ind-realestate", alt: "Modern dark steel and glass high-rise tower facade with silver edge lighting" },
  indHospitality: { id: "kaltrid/ind-hospitality", alt: "Dark minimalist luxury hotel atrium with monolithic stone columns and reflection pool" },
  indLogistics: { id: "kaltrid/ind-logistics", alt: "Monochrome architectural view of a modern freight terminal and structured shipping containers" },
  indServices: { id: "kaltrid/arch-corner", alt: "Razor-sharp dark architectural glass facade corner for professional services" },
  indGrowing: { id: "kaltrid/arch-planes", alt: "Layered ascending smoked-glass planes representing scalable business growth" },
} as const;

export type MediaKey = keyof typeof media;

export const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "";
