
export function createSegmentation(onResults) {

    const segmentation = new window.SelfieSegmentation({
        locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation/${file}`;
        }
    });

    segmentation.setOptions({
        modelSelection: 1
    });

    segmentation.onResults(onResults);

    return segmentation;
}
