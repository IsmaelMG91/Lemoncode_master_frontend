'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { routeConstants } from '#core/constants';
import * as api from './api';
import * as viewModel from './house.vm';
import { mapHouseFromVmToApi } from './house.mappers';
import classes from './house.module.css';

interface Props {
  house: viewModel.House;
}

export const House: React.FC<Props> = (props) => {
  const { house } = props;
  const router = useRouter();

  // const handleBook = async () => {
  //   try {
  //     const apiHouse = mapHouseFromVmToApi({
  //       ...house,
  //       isBooked: !house.isBooked,
  //     });
  //     await api.bookHouse(apiHouse);
  //     router.push(routeConstants.houseList);
  //   } catch (error) {
  //     console.error({ error });
  //   }
  // };

  return (
    <div className={classes.card}>
      <div className={classes.houseTitle}>
        <h1 className={classes.name}>{house.name}</h1>
        <h3>{house.price}€ / noche</h3>
      </div>
      <div className={classes.housePresentation}>
        <Image
          className={classes.img}
          alt={house.name}
          src={house.image}
          width={600}
          height={450}
          loading="lazy"
        />
        <div className={classes.houseData}>
          <h3>Descripción:</h3>
          <p>{house.description}</p>
          <h3>Dirección:</h3>
          <p>{house.address}</p>
          <h3>
            Habitaciones: <span className={classes.span}>{house.bedrooms}</span>
          </h3>
          <h3>
            Camas: <span className={classes.span}>{house.beds}</span>
          </h3>
          <h3>
            Baños: <span className={classes.span}>{house.bathrooms}</span>
          </h3>
        </div>
      </div>
      <div>
        <h3>Reseñas:</h3>
        {house.reviews.map((r) => (
          <div className={classes.houseReview} key={r.id}>
            <p>Fecha: {r.date}</p>
            <p>
              {r.author}: {r.comment}
            </p>
            <p>Estrellas: {r.rating}</p>
          </div>
        ))}
      </div>
      {/* <button
        className={`${classes.book} ${
          house.isBooked ? classes.secondary : classes.primary
        }`}
        onClick={handleBook}
      >
        {house.isBooked ? 'Descartar reserva' : 'Reservar'}
      </button> */}
    </div>
  );
};
