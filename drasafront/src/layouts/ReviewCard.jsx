import React from "react";

const ReviewCard = (props) => {
  return (
    <div className=" w-full md:w-1/3 bg-white border-2 border-lightText md:border-none p-5 rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px]">
      <div>
        <p className=" text-lightText">
          "As a student, lunchtime used to be stressful because of the long lines at the canteen. With this website, I can order food before the break and simply collect it when it’s ready. It saves me at least 15 minutes every day, which I
          can now use to relax with my friends. The menu is also very clear, and I can check the prices before ordering."
        </p>
      </div>

      <div className=" flex flex-row justify-center items-center mt-4 gap-4">
        <img className="rounded-full w-16 h-16 object-cover" src={props.img} alt="img" />
        <h3 className=" font-semibold ">{props.name}</h3>
      </div>
    </div>
  );
};

export default ReviewCard;
