import React from "react";
import Lottie from "lottie-react";
import Sound from "../../assets/Sound.json"

const AnimationSound = () => {
    return (
        <div style={{width: 150, height: 150}}>
            <Lottie animationData={Sound}  loop={true} />
        </div>
    )
}

export default AnimationSound