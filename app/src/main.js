import '@fontsource-variable/schibsted-grotesk'
import './assets/main.scss'

import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import axios from 'axios'

import App from './App.vue'
import AdminApp from './views/Admin/AdminApp.vue'
import AdminHomePage from './views/Admin/AdminHomePage.vue'
import HomeApp from './views/Home/HomeApp.vue'
import HomePage from './views/Home/HomePage.vue'
import LoginPage from './views/Home/LoginPage.vue'
import ErrorPage from './views/ErrorPage.vue'

const app = createApp(App);

const router = createRouter({
    history: createWebHistory(),
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) return savedPosition;

        const section = to.hash && document.getElementById(to.hash.slice(1));
        if (section) return { el: section, top: parseFloat(getComputedStyle(section).scrollMarginTop) || 0 };

        return { top: 0 };
    },
    routes: [
        {
            path: "/", name: "HomeApp", component: HomeApp, children: [
                { path: "/", name: "Home", component: HomePage },
                { path: "/login", name: "Login", component: LoginPage },
            ]
        },
        {
            path: "/admin", name: "AdminApp", component: AdminApp, children: [
                { path: "/admin", name: "AdminHome", component: AdminHomePage }
            ]
        },
        { path: "/unauthorized", name: "Unauthorized", component: ErrorPage },
        { path: "/forbidden", name: "Forbidden", component: ErrorPage },
        { path: "/:notFound", name: "NotFound", component: ErrorPage },
    ]
});

let resume = null;

await axios.get("api/userResume/mma.ayoub@outlook.com")
    .then(response => {
        response.data.links.push({
            id: response.data.links.length,
            userId: Math.max(response.data.links.map(x => x.userId)),
            name: "Email",
            url: "mailto:" + response.data.user.email
        });

        resume = response.data;
    })
    .catch(err => {
        console.error(err);
    })

// null when the API is unavailable; HomePage shows a message for that
app.provide('resume', resume);
app.use(router).mount('#app');
