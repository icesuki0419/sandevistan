
import { startCamera } from "./camera.js";
import { createSegmentation } from "./segmentation.js";

const video = document.getElementById("webcam");
const canvas = document.getElementById("output");
const ctx = canvas.getContext("2d");

const button = document.getElementById("start-camera");
const status = document.getElementById("status");

let segmentation;
let running = false;

// AI 사람 인식 결과 처리
function onResults(results) {

    const width = canvas.width;
    const height = canvas.height;

    ctx.save();

    ctx.clearRect(0, 0, width, height);

    // 사람의 영역 가져오기
    ctx.drawImage(
        results.segmentationMask,
        0, 0, width, height
    );

    // 사람 영역에 원본 영상 적용
    ctx.globalCompositeOperation = "source-in";

    ctx.drawImage(
        results.image,
        0, 0, width, height
    );

    // 배경을 검은색으로 변경
    ctx.globalCompositeOperation = "destination-over";

    ctx.fillStyle = "#080b0d";
    ctx.fillRect(0, 0, width, height);

    ctx.restore();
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

        status.textContent = "LOADING AI...";

        segmentation = createSegmentation(onResults);

        await segmentation.initialize();

        running = true;

        status.textContent = "AI ONLINE";
        button.textContent = "SYSTEM ONLINE";

        processFrame();

    } catch (error) {

        status.textContent = "SYSTEM ERROR";
        button.disabled = false;

        console.error(error);
    }

});
