import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import { VideoCard } from "../components/VideoCard";


export default function Home() {
  return (
    <div>
      <VideoCard 
        title = {"South Movie Teaser | Kajal Aggarwal"}
        image = {"image.png"}
        thumbnail = {"thumbnail.png"}
        channel = {"t-series"}
        views = {"47Mn"}
        timestamp = {"15 days ago"}
      />
      
    </div>
  );
} 
