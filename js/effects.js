
// 잔상 설정
const MAX_TRAILS = 6;
const CAPTURE_INTERVAL = 90;
const TRAIL_DURATION = 650;

const COLORS = [
    "#00FFD5",
    "#00FFAA",
    "#00FF66",
    "#66FF00",
    "#AAFF00",
    "#FFE600"
];

// 이전 모습 저장
let trails = [];
let lastCapture = 0;

// 잔상 초기화
export function clearTrails() {
    trails = [];
    lastCapture = 0;
}

// 사람의 이전 모습 저장
export function captureTrail(personCanvas, now) {

    if (now - lastCapture < CAPTURE_INTERVAL) {
        return;
    }

    const snapshot = document.createElement("canvas");

    snapshot.width = personCanvas.width;
    snapshot.height = personCanvas.height;

    const snapshotCtx = snapshot.getContext("2d");

    snapshotCtx.drawImage(personCanvas, 0, 0);

    trails.unshift({
        image: snapshot,
        time: now
    });

    if (trails.length > MAX_TRAILS) {
        trails.pop();
    }

    lastCapture = now;
}

// 잔상 출력
export function drawTrails(ctx, now) {

    // 오래된 잔상 제거
    trails = trails.filter(
        trail => now - trail.time < TRAIL_DURATION
    );

    // 오래된 잔상부터 출력
    for (let i = trails.length - 1; i >= 0; i--) {

        const trail = trails[i];
        const age = now - trail.time;

        const opacity =
            (1 - age / TRAIL_DURATION) * 0.75;

        const ghost = document.createElement("canvas");

        ghost.width = trail.image.width;
        ghost.height = trail.image.height;

        const ghostCtx = ghost.getContext("2d");

        ghostCtx.drawImage(trail.image, 0, 0);

        // 사람 영역에만 색상 적용
        // 사람의 디테일을 유지하면서 색상 적용
        ghostCtx.globalCompositeOperation = "source-atop";

        ghostCtx.globalAlpha = 0.65;

        ghostCtx.fillStyle = COLORS[i % COLORS.length];

        ghostCtx.fillRect(
            0, 0,
            ghost.width,
            ghost.height
        );

        ghostCtx.globalAlpha = 1;
        ghostCtx.globalCompositeOperation = "source-over";

        ctx.save();

        // 네온 발광 효과
        ctx.shadowColor = COLORS[i % COLORS.length];
        ctx.shadowBlur = 15;
        ctx.globalAlpha = opacity;

        ctx.drawImage(ghost, 0, 0);

        // 잔상의 디테일 유지
        ctx.shadowBlur = 0;
        ctx.drawImage(ghost, 0, 0);

        ctx.restore();
    }
}
