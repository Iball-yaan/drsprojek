import React from "react";

const Button = (props) => {
  return (
    <div>
      <button className=" px-4 py-1 font-semibold border-2 border-[#3e6d49] bg-[#3e6d49] text-white hover:bg-white hover:text-[#3e6d49] hover:border-2 border-[#3e6d49] transition-all rounded-full "
      onClick={props.onClick}>
        {props.title}
      </button>
    </div>
  );
};

export default Button;
