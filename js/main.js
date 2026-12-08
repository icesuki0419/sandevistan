import {
    captureFrame,
    drawTemporal,
    resetTemporal
} from "./temporal.js";
import { drawDistortion } from "./distortion.js";
import { startCamera } from "./camera.js";
import { createSegmentation } from "./segmentation.js";

import {
    captureTrail,
    drawTrails,
    clearTrails
} from "./effects.js";

const video = document.getElementById("webcam");
const canvas = document.getElementById("output");
const ctx = canvas.getContext("2d");

const button = document.getElementById("start-camera");
const status = document.getElementById("status");

// 사람의 모습만 저장하는 Canvas
const personCanvas = document.createElement("canvas");
const personCtx = personCanvas.getContext("2d");

let segmentation;
let running = false;
let active = false;
let distortionIntensity = 0;

// AI 분석 결과 처리
function onResults(results) {

    const width = canvas.width;
    const height = canvas.height;

    const now = performance.now();

    // 사람과 배경 분리
    personCtx.save();

    personCtx.clearRect(0, 0, width, height);

    personCtx.drawImage(
        results.segmentationMask,
        0, 0, width, height
    );

    personCtx.globalCompositeOperation = "source-in";

    personCtx.drawImage(
        results.image,
        0, 0, width, height
    );

    personCtx.restore();

    // 원본 카메라 영상 출력
    
        ctx.clearRect(0, 0, width, height);

        ctx.drawImage(
            results.image,
            0, 0, width, height
        );

        // 시간 지연 효과
        if (active) {

            captureFrame(canvas, now);

            drawTemporal(ctx, now);
        }

    // 산데비스탄 활성화
    
    if (active) {

        drawTrails(ctx, now);

        ctx.drawImage(personCanvas, 0, 0);

        captureTrail(personCanvas, now);
    }

    // 화면 왜곡 강도 조절
    const targetIntensity = active ? 1 : 0;

    distortionIntensity +=
        (targetIntensity - distortionIntensity) * 0.15;

    if (distortionIntensity > 0.01) {

        drawDistortion(
            ctx,
            width,
            height,
            distortionIntensity
        );

        // 현재 인물을 선명하게 다시 출력
        ctx.drawImage(personCanvas, 0, 0);
    }
}
  

// 실시간 영상 분석
async function processFrame() {

    if (!running) return;

    try {

        await segmentation.send({
            image: video
        });

        requestAnimationFrame(processFrame);

    } catch (error) {

        running = false;

        status.textContent = "AI ERROR";

        console.error(error);
    }
}

// 카메라 시작
button.addEventListener("click", async () => {

    button.disabled = true;

    try {

        status.textContent = "CONNECTING CAMERA...";

        await startCamera(video);

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        personCanvas.width = canvas.width;
        personCanvas.height = canvas.height;

        status.textContent = "LOADING AI...";

        segmentation = createSegmentation(onResults);

        await segmentation.initialize();

        running = true;

        status.textContent = "SANDEVISTAN READY";

        button.textContent = "PRESS SPACE TO ACTIVATE";

        button.blur();

        processFrame();

    } catch (error) {

        status.textContent = "SYSTEM ERROR";

        button.disabled = false;

        console.error(error);
    }
});

// 스페이스바로 산데비스탄 발동 및 해제
document.addEventListener("keydown", (event) => {

    if (event.code === "Space" && running) {

        event.preventDefault();

        if (event.repeat) return;

        active = !active;

        clearTrails();
        resetTemporal();

        if (active) {

            status.textContent = "SANDEVISTAN ACTIVE";

            button.textContent = "PRESS SPACE TO DEACTIVATE";

        } else {

            status.textContent = "SANDEVISTAN READY";

            button.textContent = "PRESS SPACE TO ACTIVATE";
        }
    }
});
