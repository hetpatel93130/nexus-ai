import type { BaseDetector } from "./detectors/BaseDetector";

import { calculatorDetector } from "./detectors/CalculatorDetector";
import { weatherDetector } from "./detectors/WeatherDetector";
import { mapsDetector } from "./detectors/MapsDetector";
import { searchDetector } from "./detectors/SearchDetector";
import { visionDetector } from "./detectors/VisionDetector";
import { imageGenerationDetector } from "./detectors/ImageGenerationDetector";
import { codingDetector } from "./detectors/CodingDetector";
import { documentDetector } from "./detectors/DocumentDetector";
import { translationDetector } from "./detectors/TranslationDetector";
import { jsonDetector } from "./detectors/JsonDetector";
import { toolDetector } from "./detectors/ToolDetector";
import { creativeDetector } from "./detectors/CreativeDetector";
import { summarizationDetector } from "./detectors/SummarizationDetector";
import { chatDetector } from "./detectors/ChatDetector";

export const detectorRegistry: BaseDetector[] = [
    calculatorDetector,
    weatherDetector,
    mapsDetector,
    searchDetector,
    visionDetector,
    imageGenerationDetector,
    codingDetector,
    documentDetector,
    translationDetector,
    jsonDetector,
    toolDetector,
    creativeDetector,
    summarizationDetector,
    chatDetector,
];