import React, { useContext } from 'react';
import { UserContext } from '../../context/UserContext';

const FeaturedDoctors = () => {
  const { doctors } = useContext(UserContext);

  console.log({ doctors });

  return <div>FeaturedDoctors</div>;
};

export default FeaturedDoctors;
