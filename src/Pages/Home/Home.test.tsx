import React from "react";
import { render, screen } from "@testing-library/react";
import Home from "./Home";

test("let's learn how ci/cd testing works",()=>{
    render(<Home/>);
    const linkElement = screen.getByText(/hello world this is me trying to learn ci\/cd pipeline./i);
    expect(linkElement).toBeInTheDocument();
})