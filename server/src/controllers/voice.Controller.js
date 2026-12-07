import fs from "fs";
import path from "path";
import Groq from "groq-sdk";
import { ElevenLabsClient } from "elevenlabs";
import { pipeline } from "stream/promises";

import model from "../services/agent/model.service.js";
import { HumanMessage } from "@langchain/core/messages";

import { _config } from "../config/config.js";

const groq = new Groq({
  apiKey: _config.GROQ_API_KEY,
});

const elevenlabs = new ElevenLabsClient({
  apiKey: process.env.ELEVENLABS_API_KEY,
});

export const handleVoice = async (req, res) => {
  let audioPath;
  let audioStream;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Audio file is missing",
      });
    }

    audioPath = req.file.path;

    console.log("Audio received:", req.file.filename);

    const transcription = await groq.audio.transcriptions.create({
      file: fs.createReadStream(audioPath),
      model: "whisper-large-v3-turbo",
      response_format: "json",
      language: "hi",
    });

    const userText = transcription.text?.trim();

    if (!userText) {
      return res.status(400).json({
        success: false,
        message: "Could not understand the audio",
      });
    }

    console.log("Transcribed text:", userText);

    const aiResult = await model.invoke([new HumanMessage(userText)]);

    const aiResponse =
      typeof aiResult.content === "string"
        ? aiResult.content
        : JSON.stringify(aiResult.content);

    console.log("AI response:", aiResponse);

    try {
      audioStream = await elevenlabs.textToSpeech.convert(
        "JBFqnCBsd6RMkjVDRZzb",
        {
          text: aiResponse,
          modelId: "eleven_multilingual_v2",
          outputFormat: "mp3_44100_128",
        },
      );
    } catch (error) {
      console.error("ElevenLabs error:", error);
      console.log("Status code:", error.statusCode);

      if (error.body) {
        try {
          const reader = error.body.getReader();
          const decoder = new TextDecoder();

          let responseBody = "";

          while (true) {
            const { done, value } = await reader.read();

            if (done) break;

            responseBody += decoder.decode(value, {
              stream: true,
            });
          }

          responseBody += decoder.decode();

          console.log("ElevenLabs actual error body:", responseBody);
        } catch (bodyError) {
          console.error("Unable to read error body:", bodyError);
        }
      }

      throw error;
    }

    const outputDir = path.join(process.cwd(), "uploads", "voice");

    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, {
        recursive: true,
      });
    }

    const audioFileName = `response-${Date.now()}.mp3`;

    const generatedAudioPath = path.join(outputDir, audioFileName);

    await pipeline(audioStream, fs.createWriteStream(generatedAudioPath));

    console.log("Generated audio:", audioFileName);

    return res.status(200).json({
      success: true,
      transcribedText: userText,
      response: aiResponse,
      audioUrl: `/uploads/voice/${audioFileName}`,
    });
  } catch (error) {
    console.error("Voice controller error:", error);

    return res.status(500).json({
      success: false,
      message: "Voice processing failed",
    });
  } finally {
    if (audioPath && fs.existsSync(audioPath)) {
      fs.unlink(audioPath, (error) => {
        if (error) {
          console.error("Uploaded audio cleanup error:", error);
        }
      });
    }
  }
};
