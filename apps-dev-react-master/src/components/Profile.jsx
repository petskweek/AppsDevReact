import React from 'react';
import ProfilePicture from './ProfilePicture';
import AboutMe from './AboutMe';
import Skills from './Skills';
import Button from './Button';

const Profile = () => {
  return (
    <div>
      <ProfilePicture />
      <AboutMe />
      <Skills />
      <Button />
    </div>
  );
};

export default Profile;
