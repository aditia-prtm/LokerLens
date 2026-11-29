export async function extractTextFromImage(
  file: File,
  onProgress?: (percent: number) => void,
): Promise<string> {
  const { createWorker } = await import("tesseract.js");

  const worker = await createWorker("ind+eng", 1, {
    logger: (msg) => {
      if (msg.status === "recognizing text" && typeof msg.progress === "number") {
        onProgress?.(Math.round(msg.progress * 100));
      }
    },
  });

  try {
    const {
      data: { text },
    } = await worker.recognize(file);
    return text.replace(/\n{3,}/g, "\n\n").trim();
  } finally {
    await worker.terminate();
  }
}
