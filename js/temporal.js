
// 시간 지연 설정
const TIME_SCALE = 0.5;
const MAX_FRAMES = 30;
const CAPTURE_INTERVAL = 33;

let frames = [];
let lastCapture = 0;
let playbackTime = null;
let lastUpdate = null;

// 이전 프레임 저장
export function captureFrame(source, now) {

    if (now - lastCapture < CAPTURE_INTERVAL) {
        return;
    }

    const snapshot = document.createElement("canvas");

    snapshot.width = source.width;
    snapshot.height = source.height;

    const snapshotCtx = snapshot.getContext("2d");

    snapshotCtx.drawImage(source, 0, 0);

    frames.push({
        image: snapshot,
        time: now
    });

    if (frames.length > MAX_FRAMES) {
        frames.shift();
    }

    lastCapture = now;
}

// 시간 지연 영상 출력
export function drawTemporal(ctx, now) {

    if (frames.length === 0) return;

    if (playbackTime === null) {
        playbackTime = frames[frames.length - 1].time;
        lastUpdate = now;
    }

    const delta = now - lastUpdate;

    playbackTime += delta * TIME_SCALE;
    lastUpdate = now;

    playbackTime = Math.max(
        playbackTime,
        frames[0].time
    );

    let selected = frames[0];

    for (const frame of frames) {

        if (frame.time <= playbackTime) {
            selected = frame;
        } else {
            break;
        }
    }

    // 과거 영상의 불투명도를 낮춰 합성
        ctx.save();

        ctx.globalAlpha = 0.15;

        ctx.drawImage(selected.image, 0, 0);

        ctx.restore();
        }

// 시간 지연 초기화
export function resetTemporal() {

    frames = [];
    lastCapture = 0;
    playbackTime = null;
    lastUpdate = null;
}
