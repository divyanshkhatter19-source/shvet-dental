/** Photos in the clinic tour, in the order you would walk through. `file` is in src/assets/clinic. */
export const tour: { file: string; caption: string; alt: string; area: string; focus?: string }[] = [
  { file: 'reception-sofa-mirror.jpg', area: 'a', focus: '0 40%', caption: 'Reception, where you can sit down and settle in', alt: 'Reception with a curved sofa, cushions, a tall wavy mirror and the Shvet logo on the wall' },
  { file: 'reception-desk.jpg', area: 'b', focus: '50% 60%', caption: 'The sage green reception desk', alt: 'Sage green reception desk with a white ledge and a potted plant' },
  { file: 'reception-to-consultation-room.jpg', area: 'c', focus: '100% 0', caption: 'From reception through to the consultation room', alt: 'View from the reception sofa and table towards the glowing arch in the consultation room' },
  { file: 'consultation-room.jpg', area: 'd', focus: '30% 50%', caption: 'The consultation room, where we talk things through', alt: 'Consultation room with a desk and a chair in front of a tall lit arch' },
  { file: 'treatment-room.jpg', area: 'e', focus: '40% 50%', caption: 'The treatment room', alt: 'Treatment room with a dental chair, overhead light, cabinets and a ribbed dark wall' },
  { file: 'dental-chair.jpg', area: 'f', focus: '60% 50%', caption: 'The dental chair and its overhead light', alt: 'Beige dental chair with its light and instrument arm in front of a ribbed wall' },
];
