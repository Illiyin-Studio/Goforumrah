import Head from 'next/head' // This is a Next.js component that allows us to add things to the head of the HTML document.
import React, {useState, useReducer, useEffect} from "react" // These are React hooks that allow us to add state to our function component.
import { useImmerReducer } from "use-immer" // This is a hook that allows us to create a reducer for our state.
import Script from 'next/script' // This is a Next.js component that allows us to add scripts to our pages.

import Axios from "axios" // calling axios for ajax function post etc
Axios.defaults.baseURL = 'https://api.goforumrah.com/api/' // Declare default / base url for api axios

// My Context
import StateContext from '../context/StateContext'
import DispatchContext from '../context/DispatchContext'

//creating variable initialState to get the data
const initialState = {
  loggedIn: false,
  flashMessages: [],
  user: {
    token: '',
    username: '',
    email: '',
    role: '',
  },
};

// function ourReducer to manipulate the data that pass by useReducer and pass the manipulate data to initialState / state
function ourReducer(draft, action) {
  switch (action.type) { // using switch for differect action type that pass
    case 'login':
      draft.loggedIn = true;
      draft.user = action.data;
      return;
    case 'logout':
      draft.loggedIn = false;
      return;
    case 'flashMessages':
      draft.flashMessages.push(action.value);
      return;
  }
}  

interface IProps {
  children: React.ReactNode
  title?: string
  description?: string
  thumbnail?: string
}

const Layout = (props: IProps) => {

  // using reducer to pass and update the data of our state and dispatch function, using function our reducer to control the data and initial state to save the data
  const [state, dispatch] = useImmerReducer(ourReducer, initialState);
  const { loggedIn } = state;
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Check if running in the browser environment
      const storedToken = localStorage.getItem('umrahTokenApis');
      const storedUsername = localStorage.getItem('umrahUsername');
      const storedEmail = localStorage.getItem('umrahEmail');
      const storedRole = localStorage.getItem('umrahUserRole');

      if (storedToken && storedUsername && storedEmail && storedRole) {
        dispatch({
          type: 'login',
          data: {
            token: storedToken,
            username: storedUsername,
            email: storedEmail,
            role: storedRole,
          },
        });
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Check if running in the browser environment
      if (loggedIn) {
        localStorage.setItem('umrahTokenApis', state.user.token);
        localStorage.setItem('umrahUsername', state.user.username);
        localStorage.setItem('umrahEmail', state.user.email);
        localStorage.setItem('umrahUserRole', state.user.role);
      } else {
        localStorage.removeItem('umrahTokenApis');
        localStorage.removeItem('umrahUsername');
        localStorage.removeItem('umrahEmail');
        localStorage.removeItem('umrahUserRole');
      }
    }
  }, [loggedIn]);

  let { children, title, description, thumbnail } = props

  title = title || 'GoForUmrah - Your Umrah Partner'
  description = description || 'Your Umrah Partner'
  thumbnail = thumbnail || ''

  return (
    <>
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta id="meta-vp" name="viewport" content="width=device-width" />

        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={thumbnail} />
        <meta property="og:type" content="website" />

        <meta property="twitter:title" content={title} />
        <meta property="twitter:description" content={description} />
        <meta property="twitter:image" content={thumbnail} />
        <meta property="twitter:card" content="summary_large_image" />

        <link rel="icon" href="/favicon.ico" />
      </Head>

      {children}
      </DispatchContext.Provider>
    </StateContext.Provider>
    </>
  )
}

export default Layout