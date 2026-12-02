
"use client";

import { useState } from "react";

import PageOne from "@/pages/PageOne";
import PageTwo from "@/pages/PageTwo";
import PageThree from "@/pages/PageThree";
import PageFour from "@/pages/PageFour";
import PageFive from "@/pages/PageFive";
import PageSix from "@/pages/PageSix";
import PageSeven from "@/pages/PageSeven";
import PageTransition from "@/components/PageTransition";

type PageNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export default function Home() {
  const [currentPage, setCurrentPage] =
    useState<PageNumber>(1);

  const [errorReturnPage, setErrorReturnPage] =
    useState<1 | 3>(1);

  const navigateToError = (fromPage: 1 | 3) => {
    setErrorReturnPage(fromPage);
    setCurrentPage(2);
  };

  return (
    <PageTransition pageKey={`page-${currentPage}`}>
      {currentPage === 1 && (
        <PageOne
          onYes={() => setCurrentPage(3)}
          onNo={() => navigateToError(1)}
        />
      )}

      {currentPage === 2 && (
        <PageTwo
          onTryAgain={() =>
            setCurrentPage(errorReturnPage)
          }
        />
      )}

      {currentPage === 3 && (
        <PageThree
          onYes={() => setCurrentPage(4)}
          onNo={() => navigateToError(3)}
        />
      )}

      {currentPage === 4 && (
        <PageFour
          onNext={() => setCurrentPage(5)}
        />
      )}

      {currentPage === 5 && (
        <PageFive onNext={() => setCurrentPage(6)} />
      )}

      {currentPage === 6 && (
        <PageSix onNext={() => setCurrentPage(7)} />
      )}

      {currentPage === 7 && (
        <PageSeven onNext={() => setCurrentPage(8)} />
      )}
      {currentPage >= 8 && (
        <main className="main-container">
          <section className="surprise-card">
            <div className="card-content">
              <h1 className="heading">Coming Soon! ❤️</h1>
              <p className="message-text">
                Your next surprise is being prepared.
              </p>
            </div>
          </section>
        </main>
      )}
    </PageTransition>
  );
}
