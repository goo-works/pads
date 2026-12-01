export const generateVideoThumbnail = (videoFile: Blob) : Promise<string> => {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.preload = "metadata";
    video.muted = true;
    video.playsInline = true;

    const videoUrl = URL.createObjectURL(videoFile);

    const cleanup = () => {
      video.onloadedmetadata = null;
      video.onseeked = null;
      video.onerror = null;
      video.removeAttribute("src");
      video.load();
      URL.revokeObjectURL(videoUrl);
    };

    const fail = (error: Error) => {
      cleanup();
      reject(error);
    };

    video.onloadedmetadata = () => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) {
        fail(new Error("Video duration is unavailable"));
        return;
      }

      try {
        video.currentTime = Math.min(1, video.duration / 2);
      } catch (error) {
        fail(error instanceof Error ? error : new Error("Video seek failed"));
      }
    };

    video.onseeked = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        if (!canvas.width || !canvas.height) {
          throw new Error("Video dimensions are unavailable");
        }

        const ctx = canvas.getContext("2d");
        if(!ctx) {
          throw new Error("Canvas context could not be created");
        }

        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        const thumbnailUrl = canvas.toDataURL("image/jpeg", 0.8);

        cleanup();
        resolve(thumbnailUrl)
      } catch (error) {
        fail(error instanceof Error ? error : new Error("Thumbnail generation failed"));
      }
    }

    video.onerror = () => fail(new Error("Video could not be loaded"));
    video.src = videoUrl;
  })
}