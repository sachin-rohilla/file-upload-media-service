import prisma from "../prisma";
import { generateThumbnail } from "../utils/thumbnail_generator";

interface ThumbnailJob {
  fileId: string;
  originalPath: string;
  filename: string;
}

const queue: ThumbnailJob[] = [];

let isProcessing = false;

export const addThumbnailJob = (job: ThumbnailJob) => {
  console.log("📥 Job added to queue:", job.filename);
  queue.push(job);
  processQueue();
};

export const processQueue = async () => {
  if (isProcessing) {
    console.log("⚠ Already processing...");
    return;
  }

  isProcessing = true;
  console.log("🚀 Queue processing started");

  while (queue.length > 0) {
    console.log("📦 Jobs remaining:", queue.length);

    const job = queue.shift();
    if (!job) break;

    try {
      const thumbnailPath = await generateThumbnail(
        job.originalPath,
        job.filename,
      );

      await prisma.file.update({
        where: { id: job.fileId },
        data: { thumbnailPath },
      });
    } catch (err) {
      console.error("❌ Error:", err);
    }
  }

  console.log("🏁 Queue processing finished");
  isProcessing = false;
};

// note why we use process variable
// 📌 Problem Description: Missing isProcessing in Queue System
// 🔎 What Was the Issue?

// In the thumbnail queue system, the processQueue() function was being called every time a new job was added using addThumbnailJob().

// export const addThumbnailJob = (job: ThumbnailJob) => {
//   queue.push(job);
//   processQueue();
// };

// Since there was no isProcessing flag, the system allowed multiple executions of processQueue() at the same time.

// ⚠️ Why Is This a Problem?

// When multiple files are uploaded quickly:

// addThumbnailJob() gets called multiple times.

// Each call starts a new processQueue() loop.

// Multiple async loops start running simultaneously.

// All loops access the same shared queue.

// This creates a race condition.

// 🚨 What Is a Race Condition?

// A race condition happens when:

// Two or more asynchronous processes access and modify shared data at the same time, causing unpredictable behavior.

// In this case:

// Multiple loops try to remove (shift) items from the same queue.

// Jobs may be processed unpredictably.

// Database updates may overlap.

// The system behavior becomes unstable.

// 🧠 Root Cause

// The queue processor did not prevent multiple concurrent executions.

// There was no control mechanism to ensure:

// Only one processQueue() runs at a time.

// ✅ Why isProcessing Fixes It

// The isProcessing flag acts as a lock mechanism.

// if (isProcessing) return;

// This ensures:

// If the queue is already being processed, do not start another loop.

// Only one async processor handles the queue.

// Jobs are processed sequentially (one by one).

// No race condition occurs.

// 🎯 Final Summary (Short Version for Notes)

// Issue:
// Without isProcessing, multiple processQueue() functions could run simultaneously when multiple jobs were added quickly.

// Problem Caused:
// This created race conditions because multiple async loops accessed and modified the same shared queue.

// Solution:
// Use an isProcessing flag to ensure that only one queue processor runs at a time.
