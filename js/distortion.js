
// 화면 왜곡 설정
const ZOOM_STRENGTH = 0.035;
const RGB_SHIFT = 4;
const VIGNETTE_STRENGTH = 0.55;

// 영상 복사용 Canvas
const buffer = document.createElement("canvas");
const bufferCtx = buffer.getContext("2d");

export function drawDistortion(ctx, width, height, intensity = 1) {

    if (intensity <= 0) return;

    // Canvas 크기 설정
    if (buffer.width !== width || buffer.height !== height) {
        buffer.width = width;
        buffer.height = height;
    }

    // 현재 화면 복사
    bufferCtx.clearRect(0, 0, width, height);
    bufferCtx.drawImage(ctx.canvas, 0, 0);

    ctx.save();

    // 1. 공간 왜곡 효과
    ctx.globalAlpha = 0.12 * intensity;

    for (let i = 1; i <= 3; i++) {

        const scale = 1 + ZOOM_STRENGTH * i * intensity;

        const w = width * scale;
        const h = height * scale;

        ctx.drawImage(
            buffer,
            (width - w) / 2,
            (height - h) / 2,
            w,
            h
        );
    }

    ctx.globalAlpha = 1;

    // 2. 색상 어긋남 효과
    const shift = RGB_SHIFT * intensity;

    ctx.globalCompositeOperation = "screen";
    ctx.globalAlpha = 0.12 * intensity;

    ctx.filter = "sepia(1) saturate(4) hue-rotate(100deg)";
    ctx.drawImage(buffer, -shift, 0);

    ctx.filter = "sepia(1) saturate(4) hue-rotate(160deg)";
    ctx.drawImage(buffer, shift, 0);

    ctx.filter = "none";
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;

    // 3. 전체 색감 변화
    ctx.fillStyle = `rgba(0, 255, 150, ${0.06 * intensity})`;
    ctx.fillRect(0, 0, width, height);

    // 4. 화면 가장자리 어둡게 처리
    const gradient = ctx.createRadialGradient(
        width / 2,
        height / 2,
        Math.min(width, height) * 0.25,
        width / 2,
        height / 2,
        Math.hypot(width, height) / 2
    );

    gradient.addColorStop(0, "rgba(0, 0, 0, 0)");

    gradient.addColorStop(
        1,
        `rgba(0, 15, 10, ${VIGNETTE_STRENGTH * intensity})`
    );

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    ctx.restore();
}
