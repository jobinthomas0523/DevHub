import React, { useEffect, useState } from "react";

import Header from "../../components/Header";
import Sidebar from "../components/Siderbar";

import {
  Modal,
  ModalBody,
  ModalHeader,
  Button,
} from "flowbite-react";

import {
  getExpertsAPI,
  createHireRequestAPI
} from "../../services/allAPIs";

function ExploreExperts() {

  // STATES

  const [experts, setExperts] = useState([]);

  const [selectedExpert, setSelectedExpert] = useState(null);

  // VIEW MODAL
  const [openViewModal, setOpenViewModal] = useState(false);

  // HIRE MODAL
  const [openHireModal, setOpenHireModal] = useState(false);

  // REQUEST DATA
  const [requestData, setRequestData] = useState({

    title: "",

    description: "",

    budget: "",

    deadline: ""

  });

  // FETCH EXPERTS

  const getExperts = async () => {

    const res = await getExpertsAPI();

    if (res.status === 200) {

      setExperts(res.data);

    } else {

      console.log(res);

    }

  };

  useEffect(() => {

    getExperts();

  }, []);

  // VIEW EXPERT

  const handleView = (expert) => {

    setSelectedExpert(expert);

    setOpenViewModal(true);

  };
  // OPEN HIRE MODAL

  const handleHireOpen = (expert) => {

    setSelectedExpert(expert);

    setOpenHireModal(true);

  };

  // SEND HIRE REQUEST
  const handleHireRequest = async () => {

    const body = {

      expert: selectedExpert._id,

      title: requestData.title,

      description: requestData.description,

      budget: requestData.budget,

      deadline: requestData.deadline

    };

    const res = await createHireRequestAPI(body);

    if (res.status === 201) {

      alert("Hire request sent successfully 🚀");

      setOpenHireModal(false);

      setRequestData({

        title: "",

        description: "",

        budget: "",

        deadline: ""

      });

    } else {

      console.log(res);

    }

  };

  return (

    <div className="bg-gray-100 min-h-screen">

      <Header />

      <div className="flex pt-20">

        {/* SIDEBAR */}
        <div className="w-64 fixed left-0 top-20 h-full">
          <Sidebar />
        </div>

        {/* MAIN */}
        <div className="ml-64 flex-1 px-6 py-6">

          {/* TITLE */}
          <h1 className="text-3xl font-bold mb-6">
            Explore Experts 🚀
          </h1>

          {/* SEARCH BAR */}
          <div className="bg-white p-4 rounded-lg shadow flex flex-wrap gap-4 mb-6 items-center">

            <input
              type="text"
              placeholder="Search skills..."
              className="flex-1 min-w-[200px] border p-2 rounded-md outline-none"
            />

            <select className="border p-2 rounded-md">
              <option>All Skills</option>
              <option>React</option>
              <option>Node</option>
              <option>MongoDB</option>
            </select>

          </div>

          {/* EXPERT GRID */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {

              experts.length > 0

                ?

                experts.map((exp, index) => (

                  <div
                    key={index}
                    className="bg-white p-5 rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition duration-300"
                  >

                    {/* PROFILE */}
                    <div className="flex items-center gap-3 mb-4">

                      <img

                        src={
                          exp.profile
                            ? `http://localhost:3000${exp.profile}`
                            : "https://i.pravatar.cc/100"
                        }

                        className="w-12 h-12 rounded-full object-cover"

                        alt="profile"
                      />

                      <div>

                        <h3 className="font-semibold">
                          {exp.name}
                        </h3>

                        <p className="text-xs text-gray-500">
                          {exp.completedJobs || 0} Jobs Completed
                        </p>

                      </div>

                    </div>

                    {/* SKILLS */}
                    <div className="flex flex-wrap gap-2 mb-3">

                      {

                        exp.skills?.map((skill, i) => (

                          <span
                            key={i}
                            className="bg-blue-100 text-blue-600 px-2 py-1 text-xs rounded"
                          >

                            {skill}

                          </span>

                        ))

                      }

                    </div>

                    {/* RATING */}
                    <div className="flex items-center gap-1 text-yellow-400 mb-2">

                      {"⭐".repeat(exp.rating || 0)}

                      {"☆".repeat(5 - (exp.rating || 0))}

                    </div>

                    {/* RATE */}
                    <p className="text-sm text-gray-600 mb-4">
                      ₹{exp.hourlyRate}/hr
                    </p>

                    {/* ACTIONS */}
                    <div className="flex gap-3">

                      {/* VIEW */}
                      <button

                        onClick={() => handleView(exp)}

                        className="flex-1 border border-gray-300 py-2 rounded-md text-sm hover:bg-gray-100"
                      >

                        View

                      </button>

                      {/* HIRE */}
                      <button

                        onClick={() => handleHireOpen(exp)}

                        className="flex-1 bg-[#14b8a5] text-white py-2 rounded-md text-sm hover:bg-[#028e7e]"
                      >

                        Hire

                      </button>

                    </div>

                  </div>

                ))

                :

                <p className="text-gray-500">
                  No experts found
                </p>

            }

          </div>

        </div>

      </div>

      {/* VIEW MODAL */}
      <Modal

        show={openViewModal}

        onClose={() => setOpenViewModal(false)}

        dismissible
      >

        <ModalHeader>

          Expert Profile

        </ModalHeader>

        <ModalBody>

          {

            selectedExpert && (

              <div>

                <div className="flex items-center gap-4 mb-5">

                  <img

                    src={
                      selectedExpert.profile
                        ? `http://localhost:3000${selectedExpert.profile}`
                        : "https://i.pravatar.cc/100"
                    }

                    className="w-20 h-20 rounded-full object-cover"

                    alt="profile"
                  />

                  <div>

                    <h2 className="text-2xl font-bold">
                      {selectedExpert.name}
                    </h2>

                    <p className="text-gray-500">
                      {selectedExpert.completedJobs || 0} Jobs Completed
                    </p>

                  </div>

                </div>

                {/* SKILLS */}
                <div className="flex flex-wrap gap-2 mb-4">

                  {

                    selectedExpert.skills?.map((skill, i) => (

                      <span
                        key={i}
                        className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm"
                      >

                        {skill}

                      </span>

                    ))

                  }

                </div>

                {/* BIO */}
                <p className="text-gray-600 leading-relaxed">
                  {selectedExpert.bio}
                </p>

              </div>

            )

          }

        </ModalBody>

      </Modal>

      {/* HIRE MODAL */}
      <Modal

        show={openHireModal}

        onClose={() => setOpenHireModal(false)}

        dismissible
      >

        <ModalHeader>

          Hire Expert 🚀

        </ModalHeader>

        <ModalBody>

          {

            selectedExpert && (

              <div className="space-y-4">

                {/* EXPERT */}
                <div className="flex items-center gap-3">

                  <img

                    src={
                      selectedExpert.profile
                        ? `http://localhost:3000${selectedExpert.profile}`
                        : "https://i.pravatar.cc/100"
                    }

                    className="w-14 h-14 rounded-full object-cover"

                    alt="profile"
                  />

                  <div>

                    <h3 className="font-semibold">
                      {selectedExpert.name}
                    </h3>

                    <p className="text-sm text-gray-500">
                      Expert
                    </p>

                  </div>

                </div>

                {/* TITLE */}
                <input
                  type="text"
                  placeholder="Project Title"
                  value={requestData.title}
                  onChange={(e) =>
                    setRequestData({
                      ...requestData,
                      title: e.target.value
                    })
                  }
                  className="w-full border rounded-lg p-3 outline-none"
                />

                {/* DESCRIPTION */}
                <textarea
                  rows={4}
                  placeholder="Project Description"
                  value={requestData.description}
                  onChange={(e) =>
                    setRequestData({
                      ...requestData,
                      description: e.target.value
                    })
                  }
                  className="w-full border rounded-lg p-3 outline-none"
                />

                {/* BUDGET */}
                <input
                  type="number"
                  placeholder="Budget"
                  value={requestData.budget}
                  onChange={(e) =>
                    setRequestData({
                      ...requestData,
                      budget: e.target.value
                    })
                  }
                  className="w-full border rounded-lg p-3 outline-none"
                />

                {/* DEADLINE */}
                <input
                  type="text"
                  placeholder="Deadline"
                  value={requestData.deadline}
                  onChange={(e) =>
                    setRequestData({
                      ...requestData,
                      deadline: e.target.value
                    })
                  }
                  className="w-full border rounded-lg p-3 outline-none"
                />

                {/* BUTTON */}
                <Button
                  onClick={handleHireRequest}
                  className="w-full bg-[#14b8a5]"
                >
                  Send Hire Request
                </Button>

              </div>

            )

          }

        </ModalBody>

      </Modal>

    </div>

  );

}

export default ExploreExperts;