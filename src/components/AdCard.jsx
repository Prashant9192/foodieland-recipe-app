import React from 'react';

const AdCard = () => {
  return (
    <div className="bg-gradient-to-b from-green-dark to-green-deep rounded-3xl p-8 text-center text-white relative overflow-hidden flex flex-col justify-between h-full">
      <div>
        <h3 className="font-lobster text-3xl leading-snug relative z-10">Don’t forget to eat healthy food</h3>
      </div>
      <div className="relative">
        <img src="https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/cd3f/c786/be8146a0b252a22c435d87ce85069550?Expires=1762732800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=T9rwyW3s7c8cI9p9-UPujkuhV5P03Ip5pZbn35FO6R5yGroqzDsuDdeMsqCL1LKoBrx9-RP6nXVI09PVNfgp9xdfgjYHi9uWpjpSV2br1aJFphTNLjU~HU4TgSEk4r30tlyxXqQo5FNOPZvvuc7z3taB6AQGoDZlwC0ooIyG8R7aFu3IvglNCa9xq-o8GS8Y1~xSRvu8g99NDS3MWGsulo4ZKDHNMKO0k6lJiZ8Ge0~TkrJcgChad15fNtTjMbJpUUt~kF7Oje6J65OAHOZqDbSNJWUJ3SbZtWGucxlR4CpXL9XHKijiK38bSd~abIDpeyIZHBfZKdNWuJJmP8PtWA__" alt="Ad background" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-auto z-0 opacity-50" />
        <p className="text-sm text-white-60 mt-20 relative z-10">www.foodieland.com</p>
      </div>
    </div>
  );
};

export default AdCard;
