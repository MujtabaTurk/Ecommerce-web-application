import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../components/NewsLetterBox"

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img
          className="w-full md:max-w-[450px]"
          src={assets.about_img}
          alt=""
        />
        <div className="flex flex-col gap-6 justify-center md:w-2/4 text-gray-600">
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Odio
            aspernatur tempore vel fugit amet possimus accusamus maxime aliquam
            sapiente quo sed, tempora odit consequatur alias cum dignissimos
            recusandae, ad dicta. Lorem ipsum, dolor sit amet consectetur
            adipisicing elit. Odio aspernatur tempore vel fugit amet possimus
            accusamus maxime aliquam sapiente quo sed, tempora odit consequatur
            alias cum dignissimos recusandae, ad dicta.
          </p>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Odio
            aspernatur tempore vel fugit amet possimus accusamus maxime aliquam
            sapiente quo sed, tempora odit consequatur alias cum dignissimos
            recusandae, ad dicta.
          </p>
          <b className="text-gray-800">Our Mission</b>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error
            nobis, quae repellat voluptatum optio cupiditate impedit fuga quam
            excepturi accusamus quas in quaerat ducimus! Repudiandae corporis
            voluptates nisi provident. Eius?
          </p>
        </div>
      </div>
      <div className="text-xl py-4">
        <Title text1={"WHY"} text2={"CHOSE US"} />
      </div>
      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20  flex flex-col gap-5">
          <b>Quality Assurance:</b>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Repudiandae tenetur molestiae vitae ducimus, rem dolorem iusto nulla
            corrupti culpa voluptatum quaerat, officiis amet deleniti modi,
            quibusdam in consequuntur vel dolores.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20  flex flex-col gap-5">
          <b>Convenience:</b>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Repudiandae tenetur molestiae vitae ducimus, rem dolorem iusto nulla
            corrupti culpa voluptatum quaerat, officiis amet deleniti modi,
            quibusdam in consequuntur vel dolores.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20  flex flex-col gap-5">
          <b>Exeptional Customer Service:</b>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Repudiandae tenetur molestiae vitae ducimus, rem dolorem iusto nulla
            corrupti culpa voluptatum quaerat, officiis amet deleniti modi,
            quibusdam in consequuntur vel dolores.
          </p>
        </div>
      </div>
      <NewsletterBox />
    </div>
  );
};

export default About;
