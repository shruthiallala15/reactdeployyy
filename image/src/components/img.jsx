import React from "react";
import image1 from "../assets/butterfly.png";
import img from "../assets/flex.png";
import img2 from "../assets/monkey.png"
import video1 from "../assets/14554629_2160_3840_30fps.mp4";
import audio1 from "../assets/sample-file-4.mp3";
import jsondata from "../assets/data.json"

export const Images = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Media Gallery</h2>

      {/* Images */}
      <div>
        <h3>Images</h3>
        <img src={image1} alt="Butterfly" style={{ width: "300px", marginRight: "10px" }} />
        <img src={img} alt="Flex" style={{ width: "300px", marginRight: "10px" }} />
         <img src={img2} alt="Flex" style={{ width: "300px", marginRight: "10px" }} />
        

      
      </div>

      {/* Video */}
      <div style={{ marginTop: "20px" }}>
        <h3>Video</h3>
        <video controls width="500">
          <source src={video1} type="video/mp4" />
          
        </video>
      </div>

      {/* Audio */}
      <div style={{ marginTop: "20px" }}>
        <h3>Audio</h3>
        <audio controls>
          <source src={audio1} type="audio/mpeg" />
          
        </audio>
      </div>
      {jsondata.products.map((item,index) => <div>
        <p>tv name {item.title}</p>
        <h4>brand {item.brand}</h4>
      </div>)}

    </div>
    // </div>
  );
};
