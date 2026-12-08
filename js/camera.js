
export async function startCamera(video) {

    const stream = await navigator.mediaDevices.getUserMedia({
        video: {
            width: { ideal: 640 },
            height: { ideal: 360 },
            frameRate: { ideal: 30 }
        },
        audio: false
    });

    video.srcObject = stream;

    await video.play();

    return stream;
}
