export function getNextActivity(slides, progress, slideCount) {
  if (
    !Number.isInteger(slideCount) ||
    slideCount <= 0 ||
    !Array.isArray(slides) ||
    slides.length !== slideCount ||
    !Array.isArray(progress)
  ) {
    return null;
  }

  const orderedSlides = [...slides].sort(
    (left, right) => left.slide_number - right.slide_number,
  );
  if (
    orderedSlides.some(
      (slide, index) =>
        slide.slide_number !== index + 1 ||
        typeof slide.id !== "string" ||
        typeof slide.title !== "string" ||
        !slide.title.trim(),
    )
  ) {
    return null;
  }

  const completedSlideIds = new Set(
    progress
      .filter((item) => item.study_gate_completed)
      .map((item) => item.slide_id),
  );
  return (
    orderedSlides.find((slide) => !completedSlideIds.has(slide.id)) || null
  );
}
