import { routeConstants } from '#core/constants';
import Link from 'next/link';
import React from 'react';
import { House } from '../house-list.vm';
import classes from './house-item.module.css';
import Image from 'next/image';

interface Props {
  house: House;
}

export const HouseItem: React.FC<Props> = (props) => {
  const { house } = props;

  return (
    <div className={classes.card}>
      <div className={classes.row}>
        <Link href={routeConstants.house(house.id)} className={classes.link}>
          <h2 className={classes.title}>
            {/* {house.isBooked ? (
          <span className="material-icon" style={{ color: '#d32f2f' }}>
            cancel
          </span>
        ) : (
          <span className="material-icon" style={{ color: '#2e7d32' }}>
            check_circle
          </span>
        )} */}
            {house.name}
          </h2>
        </Link>
        <span className={classes.price}>{house.price} € / noche</span>
      </div>
      <p className={classes.desc}>{house.description}</p>
      <Image
        className={classes.gallery}
        src={house.image}
        alt={house.name}
        width="600"
        height="450"
      />
    </div>
  );
};
