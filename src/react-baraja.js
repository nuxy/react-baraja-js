/**
 *  React BarajaJS
 *  A plugin for spreading items in a card-like fashion.
 *
 *  Copyright 2020-2026, Marc S. Brooks (https://mbrooks.info)
 *  Licensed under the MIT license:
 *  http://www.opensource.org/licenses/mit-license.php
 */

'use strict';

import {createElement, useEffect, useRef, useState} from 'react';
import PropTypes from 'prop-types';
import checkPropTypes from 'prop-types/checkPropTypes';
import Baraja from 'baraja-js';
import 'baraja-js/dist/baraja.min.css';

/**
 * Provides React Component wrapper.
 */
export default function BarajaJS(props) {
  const ref = useRef('wrapper');

  checkPropTypes(BarajaJS.propTypes, props);

  const {children, id = 'baraja-js', options, add, fan, close, last, next} = props;

  const [baraja, setBaraja] = useState();

  useEffect(() => {
    setBaraja(
      new Baraja(
        ref.current,
        options
      )
    );
  }, []);

  useEffect(() => {
    if (add) {
      baraja.add(add);
    }
  }, [add]);

  useEffect(() => {
    if (fan) {
      baraja.fan(fan);
    }
  }, [fan]);

  useEffect(() => {
    if (close) {
      baraja.close();
    }
  }, [close]);

  useEffect(() => {
    if (last) {
      baraja.last();
    }
  }, [last]);

  useEffect(() => {
    if (next) {
      baraja.next();
    }
  }, [next]);

  return createElement(
    'ul',
    {ref, id, className: 'baraja-container'},
    children.map((Child, index) => {
      return createElement(
        'li',
        {key: index},
        Child
      );
    })
  );
}

BarajaJS.defaultProps = {
  id: 'baraja-js',
  fan: {},
  close: false,
  last: false,
  next: false
};

BarajaJS.propTypes = {
  id: PropTypes.string,
  options: PropTypes.object,
  add: PropTypes.string,
  fan: PropTypes.object,
  close: PropTypes.bool,
  last: PropTypes.bool,
  next: PropTypes.bool
};
