import React, { useRef, useState } from "react";
import default_image from "./assets/default_image.svg";
const App = () => {
  const [image, setImage] = useState("/");
  const [loading, setLoading] = useState(false);
  const imageref = useRef(null);

  const Imagegenerator = async () => {
    const prompt = imageref.current.value.trim();
    if (!prompt) {
      alert("Please enter a description!");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        "https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: "Bearer sk-7r6XwqDoLFUJr69I75qtuVfRsO9SR8Y7X9hbcO1Rt5yUuX0D",
          },
           body: JSON.stringify({
          text_prompts: [{ text: prompt }],
          cfg_scale: 7,
          height: 1024, 
          width: 1024,  
          samples: 1,
        }),
        }
      );

      const data = await response.json();
      console.log(data);

      if (data.artifacts && data.artifacts.length > 0) {
        setImage("data:image/png;base64," + data.artifacts[0].base64);
      } else {
        alert("No image generated. Try again with a different prompt.");
      }
    } catch (err) {
      console.error("Image generation failed:", err);
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="bg-black">
      <h1 className="text-2xl sm:text-3xl lg:text-3xl text-center font-extrabold text-white underline underline-offset-4  ">
        AI-IMAGE <span className="text-pink-700">GENERATOR</span>
      </h1>
      <div className="flex justify-center items-center mt-3 ">
        <img className="w-[300px] rounded-[10px] shadow-cyan-50 shadow-xl border-2  border-gray-500 sm:w-[500px]" src={image==="/"?default_image:image} alt="image" />
      </div>
      <div className="flex justify-center mt-3 ">
        <div className="sm:max-w-[500px] sm:w-full max-w-[300px] w-full  border-2 rounded-[5px] border-gray-100 flex justify-between text-white">
        <input ref={imageref} type="text" name="Searchbar" placeholder="Describe..." className="w-full  rounded-[5px] outline-none " />
        <button className="cursor-pointer bg-red-600 rounded-[10px] px-1 py-0.5 font-semibold sm:px-3 sm:py-1 text-[10px] sm:text-xl  " onClick={()=>{Imagegenerator()}}>Generator</button>
      </div>
      </div>
    </div>
  );
};
export default App;
