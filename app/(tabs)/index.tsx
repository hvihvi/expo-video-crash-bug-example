import { Dimensions, FlatList, View } from "react-native";

import { useVideoPlayer, VideoView, type VideoSource } from "expo-video";
import { useState } from "react";

const deviceHeight = Dimensions.get("window").height;
const deviceWidth = Dimensions.get("window").width;

export default function HomeScreen() {
  // TODO: add m3u8 urls here
  const m3u8_urls = [
  ];

  // The bug doesn't happen with local MP4 videos
  const local_mp4_videos = [
    require("./cat0.mp4"),
    require("./cat1.mp4"),
  ];

  // The bug doesn't happens with remote MP4 videos
  const mp4_urls = [
    "https://assets.mixkit.co/videos/26381/26381-720.mp4",
    "https://assets.mixkit.co/videos/31978/31978-720.mp4",
  ];

  const [playIndex, setPlayIndex] = useState<number>(0);
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "black",
      }}
    >
      <FlatList
        data={mp4_urls}
        renderItem={({ item, index }) => <Item source={item} playing={playIndex === index} />}
        viewabilityConfig={{
          itemVisiblePercentThreshold: 50,
        }}
        onViewableItemsChanged={({ viewableItems }) => {
          setPlayIndex(viewableItems[0]?.index ?? 0);
        }}
      />
    </View>
  );
}

function Item({ source, playing }: { source: VideoSource, playing: boolean }) {
  if(!playing) {
    return <View style={{ height: deviceHeight, width: deviceWidth, backgroundColor: "red" }} />;
  }
  return <Video source={source} />;
}

function Video({ source }: { source: VideoSource }) {
    const player = useVideoPlayer(source, (player) => {
    player.play();
  });

  return (
    <VideoView
      player={player}
      contentFit="cover"
      style={{ height: deviceHeight, width: deviceWidth }}
    />
  );
}
