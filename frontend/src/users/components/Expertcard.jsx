import { Button, Rating, RatingStar, Modal, ModalBody, ModalHeader } from "flowbite-react";
import React, { useState } from "react";
import { RxEyeOpen } from "react-icons/rx";

function Expertcard({ expert }) {

  const [openModal, setOpenModal] = useState(false);

  if (!expert) return null;

  return (
    <>
      {/* CARD */}
      <div className="bg-white relative hover:shadow-xl hover:-translate-y-1 
      transition-all duration-300 shadow p-4 rounded-xl w-full">

        {/* VIEW BUTTON */}
        <button
          onClick={() => setOpenModal(true)}
          className="absolute right-3 top-3 text-gray-500 hover:text-blue-500"
        >
          <RxEyeOpen size={18} />
        </button>

        {/* PROFILE */}
        <div className="flex items-center gap-3 mb-3">
          <img
            src={expert.profile || "https://i.pravatar.cc/100"}
            alt="avatar"
            className="w-12 h-12 rounded-full"
          />
          <div>
            <h3 className="font-semibold text-gray-800">
              {expert.name}
            </h3>
            <p className="text-xs text-gray-500">
              {expert.experience || "5 yrs experience"}
            </p>
          </div>
        </div>

        {/* SKILLS */}
        <div className="flex flex-wrap gap-2 mb-2">
          {expert.skills?.map((skill, i) => (
            <span
              key={i}
              className="bg-blue-100 text-blue-600 px-2 py-1 text-xs rounded"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* RATING */}
        <Rating className="mb-2">
          {[...Array(5)].map((_, i) => (
            <RatingStar key={i} filled={i < (expert.rating || 4)} />
          ))}
        </Rating>

        {/* RATE */}
        <p className="text-sm text-green-600 mb-3">
          ₹{expert.hourlyRate || 500}/hr
        </p>

        {/* ACTIONS */}
        <div className="flex gap-2">
          <Button
            color="light"
            className="flex-1"
            onClick={() => setOpenModal(true)}
          >
            View
          </Button>
  {/* 
            <Button className="flex-1 bg-[#14b8a5] hover:bg-blue-600 text-white">
              Hire
            </Button> */}
        </div>
      </div>

      {/* MODAL */}
      <Modal show={openModal} onClose={() => setOpenModal(false)} dismissible>
        <ModalHeader>{expert.name}</ModalHeader>

        <ModalBody>

          {/* PROFILE */}
          <div className="flex items-center gap-4 mb-4">
            <img
              src={expert.profile || "https://i.pravatar.cc/100"}
              className="w-16 h-16 rounded-full"
            />
            <div>
              <h3 className="font-semibold">{expert.name}</h3>
              <p className="text-sm text-gray-500">
                {expert.experience || "5 yrs experience"}
              </p>
            </div>
          </div>

          {/* SKILLS */}
          <div className="flex flex-wrap gap-2 mb-3">
            {expert.skills?.map((skill, i) => (
              <span
                key={i}
                className="bg-blue-100 text-blue-600 px-2 py-1 text-xs rounded"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* RATING */}
          <Rating className="mb-3">
            {[...Array(5)].map((_, i) => (
              <RatingStar key={i} filled={i < (expert.rating || 4)} />
            ))}
          </Rating>

          {/* BIO */}
          <p className="text-gray-600 text-sm mb-3">
            {expert.bio || "No description available"}
          </p>

          {/* RATE */}
          <p className="font-semibold text-lg">
            ₹{expert.hourlyRate || 500}/hr
          </p>

        </ModalBody>
      </Modal>
    </>
  );
}

export default Expertcard;