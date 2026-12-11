// AV1 WebM first, H.264 MP4 for browsers without AV1.
const VideoSources = ({ src }) => (
  <>
    <source src={`${src}.webm`} type='video/webm; codecs="av01.0.05M.08"' />
    <source src={`${src}.mp4`} type="video/mp4" />
  </>
);

export default VideoSources;
