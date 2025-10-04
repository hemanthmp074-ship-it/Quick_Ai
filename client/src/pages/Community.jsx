import { Heart } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { useUser } from '@clerk/clerk-react'; 
import { dummyPublishedCreationData } from '../assets/assets';

const Community = () => {
  const [creations, setCreations] = useState([]);
  const { user } = useUser();

  const fetchCreations = async () => {
    setCreations(dummyPublishedCreationData);
  };

  useEffect(() => {
    if (user) {
      fetchCreations();
    }
  }, [user]);

  return (
    <div className="flex-1 h-full flex flex-col gap-4 p-6">
      <h2 className="text-xl font-semibold">Creations</h2>
      <div className="bg-white h-full w-full rounded-xl overflow-y-scroll p-3">
        <div className="flex flex-wrap gap-4">
          {creations.map((creation, index) => (
            <div
              key={index}
              className="relative group w-full sm:w-[48%] lg:w-[31%] rounded-lg overflow-hidden"
            >
              <img
                src={creation.content}
                alt=""
                className="w-full h-48 object-cover rounded-lg"
              />

              <div className="absolute inset-0 flex flex-col justify-end p-3 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity text-white">
                <p className="text-sm">{creation.prompt}</p>
                <div className="flex gap-1 items-center mt-1">
                  <p>{creation.likes.length}</p>
                  <Heart
                    className={`w-5 h-5 cursor-pointer hover:scale-110 transition-transform ${
                      creation.likes.includes(user.id)
                        ? 'fill-red-500 text-red-600'
                        : 'text-white'
                    }`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Community;
