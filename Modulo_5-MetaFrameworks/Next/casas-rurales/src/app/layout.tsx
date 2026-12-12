import React from 'react';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import Image from 'next/image';
import classes from './layout.module.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

interface Props {
  children: React.ReactNode;
}

const HouseLayout = (props: Props) => {
  const { children } = props;
  return (
    <html lang="en" className={classes.root}>
      <body className={inter.className}>
        <nav className={classes.nav}>
          <Link href="/" className={classes.link}>
            <Image src="/home-logo.png" alt="logo" width="32" height="23" />
          </Link>
          <h1 className={classes.title}>Rent a house</h1>
        </nav>
        <div className={classes.content}>{children}</div>
      </body>
    </html>
  );
};

export default HouseLayout;
