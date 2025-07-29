import React from "react";
import { ABOUT_CONTENT, ABOUT_TEAM } from "@components/About/constants";

const About = () => {
  return (
    <div className="min-w-screen min-h-screen h-fit w-full bg-black pt-20 pb-10">
      <section className="max-w-7xl mx-auto px-4 space-y-10">
        <section>
          <h1 className="text-primary-yellow text-xl uppercase">About</h1>
          <div className="text-neutral-400">
            {ABOUT_CONTENT.map((paragraph, index) => (
              <p key={index} className="mb-4">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
        <section>
            <h1 className="text-primary-yellow text-xl uppercase">Team</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {ABOUT_TEAM.map((member) => (
                    <div key={member.id}>
                        <img src={member.image} alt={member.name} className="w-28 h-28 border border-neutral-50"/>
                        <div className="text-neutral-400 text-center text-sm">
                            <h2>{member.name}</h2>
                            <p>{member.role}</p>
                        </div>
                    </div>
                ))}
            </div>

        </section>
      </section>
    </div>
  );
};

export default About;
