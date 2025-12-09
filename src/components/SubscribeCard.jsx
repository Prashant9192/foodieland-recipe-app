import React from 'react';

const SubscribeCard = () => {
  return (
    <section className="py-12 lg:py-24">
      <div className="container mx-auto px-4">
        <div 
          className="bg-blue-light-bg rounded-[60px] p-8 lg:p-16 relative overflow-hidden"
        >
            <img src="https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/afef/07d8/8f7de7b3c817ff8088ad78285106b28f?Expires=1762732800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=IehUrNeibKkUS1uWScSVqA-b1p14zsORHXuZ82vRqVJhCL7uCRByFQ4a9E819gX0vJLbHxIRTabyqy-N7J1PqCK5L~PHVfzMdV~wimj1WT9cxq6paRHTqb3SUJtOr6JJ4ayyxqdsLYTlItb-55cBnGZhM1Wa-btniEGjmcuXbcQo9wllR4E4h~iR~BHDLi9UsDnJX9LM3j2~mr9JFO~-5Z5bLV8U3tYSD4zfUKkFbm7YDu1LQ3~1mbpXK2ee9O7p5RyK3UwfriMkvmTneBrlSNnC~4Tl4yfKeP0yggMFCNSkZ9tzO~GUtAWBaQZVN-gtpQDRNxe5Q0BPf~VX7Z91yA__" alt="Salad bowl" className="absolute -bottom-16 -left-24 w-80 h-80 object-contain opacity-80 hidden lg:block" />
            <img src="https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/3c60/7ae1/aa6507db237db4c1275d01f53b014a9d?Expires=1762732800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=cgcuvNRxavYB2378IcS9mJvAG9B~I~wm-HqpXsoZpM6RPjcrlzsip-f4lVxlQ6T4kT2DvA8Am7G4PBt3Sz9mzm13CS-njqi5Fh~K5t0xbc7EaiLp024ZPE6p2rXv75j4Jc18nvG6fzU9Us6G97ozZNM8IKviqCW4xefFNIKHoieK3JQ7CjC6vvghTTcSFXzijvFY3cD7WH8Y3LNmwWQb0We3wyo-1P9a7CAPfN-sVSL7K2jGLhFOnRWXW7mr5ikXxX61xkNuXAQGU899yIGz56mxjAsZxtIfPKSrO91lB~bAnAbC6IVgE9erXWKzHTc0iU0i3RYA2bFMoQZ~MZskfQ__" alt="Salad ingredients" className="absolute -top-20 -right-20 w-96 h-96 object-contain opacity-70 hidden lg:block" />

          <div className="relative text-center max-w-2xl mx-auto">
            <h2 className="font-inter font-semibold text-3xl lg:text-5xl leading-tight text-black">Deliciousness to your inbox</h2>
            <p className="font-inter text-base text-black-60 mt-4 lg:mt-6">Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim</p>
            <form className="mt-8 lg:mt-12 flex flex-col sm:flex-row items-center justify-center max-w-lg mx-auto">
              <input 
                type="email" 
                placeholder="Your email address..." 
                className="w-full sm:flex-grow p-5 text-black-60 placeholder-black-40 font-inter text-sm bg-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-dark/50 shadow-sm"
                required
              />
              <button type="submit" className="w-full sm:w-auto bg-black text-white font-inter font-semibold text-sm rounded-xl px-8 py-5 mt-4 sm:mt-0 sm:-ml-4 hover:bg-gray-800 transition-colors shadow-lg">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SubscribeCard;
