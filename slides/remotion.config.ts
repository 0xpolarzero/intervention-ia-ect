import { Config } from '@remotion/cli/config';

// Lossless intermediate frames and BT.709 tagging so the encoded clip keeps the
// exact paper colour of the HTML slides (no visible seam between clip and page).
Config.setVideoImageFormat('png');
Config.setColorSpace('bt709');
Config.setPixelFormat('yuv420p');
Config.setOverwriteOutput(true);
