/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, GeneratedImage } from '@google/genai';

// This declares the 'process' object in the global scope for TypeScript.
// The actual object is created and attached to the window by env.js.
declare global {
  // FIX: Attach `process` to the `Window` interface to avoid redeclaration errors
  // with Node.js's global `process` type definitions.
  interface Window {
    process: {
      env: {
        API_KEY: string;
      }
    }
  }
}

// FIX: Access the API key from `window.process` to align with the updated type declaration.
const ai = new GoogleGenAI({apiKey: window.process.env.API_KEY});

const form = document.getElementById('prompt-form') as HTMLFormElement;
const promptInput = document.getElementById('prompt-input') as HTMLTextAreaElement;
const generateButton = document.getElementById('generate-button') as HTMLButtonElement;
const imageGallery = document.getElementById('image-gallery');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!promptInput.value || !imageGallery) return;

    const userPrompt = promptInput.value;
    setLoading(true);
    imageGallery.innerHTML = '<div class="loader"></div>';

    try {
        const imagenPrompt = `Create a professional and abstract LinkedIn banner that visually represents the following skills and experiences: "${userPrompt}". The design should be modern, minimalist, and use a sophisticated and professional color palette. Ensure there is some negative space for a profile picture. Avoid using any text in the image itself. High-resolution.`;

        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: imagenPrompt,
            config: {
                numberOfImages: 1,
                aspectRatio: '16:9',
                outputMimeType: 'image/jpeg',
            },
        });

        displayImage(response.generatedImages?.[0]);

    } catch (error) {
        console.error("Error generating images:", error);
        displayError('Failed to generate banner. Please try again.');
    } finally {
        setLoading(false);
    }
});

function displayImage(generatedImage: GeneratedImage | undefined) {
    if (!imageGallery) return;

    imageGallery.innerHTML = '';
    if (generatedImage?.image?.imageBytes) {
        const src = `data:image/jpeg;base64,${generatedImage.image.imageBytes}`;
        const img = new Image();
        img.src = src;
        img.alt = `Generated LinkedIn Banner based on skills`;
        imageGallery.appendChild(img);
    } else {
        displayError('Could not generate a valid image.');
    }
}

function displayError(message: string) {
    if (!imageGallery) return;
    imageGallery.innerHTML = '';
    const errorParagraph = document.createElement('p');
    errorParagraph.textContent = `Error: ${message}`;
    errorParagraph.style.color = '#ff6b6b';
    imageGallery.appendChild(errorParagraph);
}

function setLoading(isLoading: boolean) {
    generateButton.disabled = isLoading;
    promptInput.disabled = isLoading;
}