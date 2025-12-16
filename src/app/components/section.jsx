"use client";
import Image from "next/image";
import React, { useRef, useState } from "react";
import dollar from "../../images/icon-dollar.svg";
import personImg from "../../images/icon-person.svg";

const Section = () => {
  const [percent, setpercent] = useState(142.55);
  const [percentage, setPercentage] = useState(0.0);
  const [person, setPerson] = useState(5);
  const inputRef = useRef(null);
  const [selected, setSelected] = useState(null);

  function calc(number, state) {
    const run = (number / 100) * state;
    const app = run.toFixed(2);
    return app;
  }
  function totalPersons() {
    const count = percentage * person;
  }
  return (
    <section className="bg-[#c5e4e7ff] text-[#00494dff] flex flex-col gap-10 justify-center min-h-screen">
      <h2 className="uppercase w-fit leading-10 mx-auto font-bold text-3xl md:text-xl tracking-[1rem]">
        spli <br />
        tter
      </h2>
      <div className="bg-white md:flex w-fit justify-center mx-auto gap-5 rounded-xl p-4 py-10">
        <div className="md:max-w-xs">
          {/*bill  */}
          <label className="font-semibold">Bill</label>
          <button className="flex w-full px-5 bg-[#f4fafbff] my-2 p-3 font-bold justify-between rounded-md">
            <Image src={dollar} alt="" className="w-fit h-fit my-auto" />{" "}
            {percent}
          </button>
          {/* select tip */}
          <h3 className="my-3 font-semibold">Select tip %</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 px-0">
            <button
              className={`${
                selected === 5
                  ? "bg-[#26c0abff] text-[#00494dff]"
                  : "bg-[#00494dff] text-white"
              }  hover:text-[#00494dff] hover:bg-[#26c0abff] py-1.5 cursor-pointer text-lg text-center rounded-lg`}
              onClick={() => {
                const set = calc(5, percent);
                setPercentage(set);
                setSelected(5);
              }}
            >
              5%
            </button>
            <button
              className={`${
                selected === 10
                  ? "bg-[#26c0abff] text-[#00494dff]"
                  : "bg-[#00494dff] text-white"
              }  hover:text-[#00494dff] hover:bg-[#26c0abff] py-1.5 cursor-pointer text-lg text-center rounded-lg`}
              onClick={() => {
                const set = calc(10, percent);
                setPercentage(set);
                setSelected(10);
              }}
            >
              5%
            </button>
            <button
              className={`${
                selected === 15
                  ? "bg-[#26c0abff] text-[#00494dff]"
                  : "bg-[#00494dff] text-white"
              }  hover:text-[#00494dff] hover:bg-[#26c0abff] py-1.5 cursor-pointer text-lg text-center rounded-lg`}
              onClick={() => {
                const set = calc(15, percent);
                setPercentage(set);
                setSelected(15);
              }}
            >
              15%
            </button>
            <button
              className={`${
                selected === 25
                  ? "bg-[#26c0abff] text-[#00494dff]"
                  : "bg-[#00494dff] text-white"
              }  hover:text-[#00494dff] hover:bg-[#26c0abff] py-1.5 cursor-pointer text-lg text-center rounded-lg`}
              onClick={() => {
                const set = calc(25, percent);
                setPercentage(set);
                setSelected(25);
              }}
            >
              25%
            </button>
            <button
              className={`${
                selected === 50
                  ? "bg-[#26c0abff] text-[#00494dff]"
                  : "bg-[#00494dff] text-white"
              }  hover:text-[#00494dff] hover:bg-[#26c0abff] py-1.5 cursor-pointer text-lg text-center rounded-lg`}
              onClick={() => {
                const set = calc(50, percent);
                setPercentage(set);
                setSelected(50);
              }}
            >
              50%
            </button>
            <input
              ref={inputRef}
              type="number"
              className="w-auto rounded-lg focus:outline-0 bg-[#f4fafbff] text-center"
              placeholder="Custom"
              onChange={(e) => {
                e.preventDefault();
                setPercentage(e.target.value);
              }}
            />
          </div>
          {/* number of people */}
          <h3 className="mb-2 mt-4 font-semibold">Number of people</h3>
          <div className="flex w-full px-5 mb-4 bg-[#f4fafbff] p-3 justify-between rounded-md">
            <Image src={personImg} alt="" className="w-fit h-fit my-auto" />
            <input
              type="number"
              className="text-end cursor-pointer focus:outline-none"
              value={person}
              onChange={(e) => {
                e.preventDefault();
                setPerson(parseFloat(e.target.value));
              }}
            />
          </div>
        </div>
        {/* tip amount */}
        <div className="bg-[#00494dff] md:w-xs p-5 flex flex-col gap-5 md:gap-10 md:py-7 rounded-lg">
          <div className="flex justify-between">
            <div className="">
              <h3 className="text-lg md:text-sm font-semibold text-white">
                Tip Amount
              </h3>
              <h4 className="text-[#7f9c9fff] md:text-xs">/ person</h4>
            </div>
            <p className="text-3xl font-bold text-[#26c0abff]">${percentage}</p>
          </div>
          <div className="flex justify-between">
            <div className="">
              <h3 className="text-lg md:text-sm font-semibold text-white">
                Total
              </h3>
              <h4 className="text-[#7f9c9fff] md:text-xs">/ person</h4>
            </div>
            <p className="text-3xl font-bold text-[#26c0abff]">
              ${(percentage * person).toFixed(2)}
            </p>
          </div>
          <button
            className="w-full md:mt-auto py-2 bg-[#26c0abff] rounded-lg font-bold my-1 text-[#00494dff]"
            onClick={() => {
              setPercentage(0.0);
              inputRef.current.value = "";
              // setPerson(0.0);
              // SetInpt("");
            }}
          >
            RESET
          </button>
        </div>
      </div>
    </section>
  );
};

export default Section;
