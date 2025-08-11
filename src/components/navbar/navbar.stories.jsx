import { Component } from "react";
import { Navbar } from "./navbar";
export default{
    title:'navbar',
    Component:Navbar,

};

const Template = (args) => <Navbar{...args}/>;
export const Default = Template.bind({});
Default.args={
    title: 'My App',
    links:[
        {name: 'home', href: '/'},
        {name: 'about', href: '/about'},
        {name: 'Contact', href: '/contact'},

    ],
};