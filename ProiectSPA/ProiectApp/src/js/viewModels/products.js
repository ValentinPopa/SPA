/**
 * @license
 * Copyright (c) 2014, 2024, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
/*
 * Your incidents ViewModel code goes here
 */
define(['../accUtils', "knockout",
  "ojs/ojarraydataprovider", "ojs/ojresponsiveutils", "ojs/ojresponsiveknockoututils","ojs/ojmutablearraydataprovider",
  "ojs/ojactioncard", "ojs/ojknockout", 
  "ojs/ojlistview", "ojs/ojbutton", "ojs/ojswitch", "ojs/ojavatar", "ojs/ojlistitemlayout","oj-c/card-view"
],
  function (accUtils, ko, ArrayDataProvider, ResponsiveUtils, ResponsiveKnockoutUtils,MutableArrayDataProvider) {
    function ProductsViewModel() {

      this.data = [
        {
          id: 1,
          name: 'Rochie Elegantă Neagră',
          title: 'Rochie de seară cu dantelă și paiete',
          image: '..\\css\\images\\5.jpg'
        },
        {
          id: 2,
          name: 'Rochie Midi Florală',
          title: 'Rochie casual din bumbac cu imprimeu floral',
          image: '../images/2.jpg'
        },
        {
          id: 3,
          name: 'Rochie Vaporoasă Albă',
          title: 'Rochie de vară din material lejer',
          image: '../images/3.jpg'
        },
        {
          id: 4,
          name: 'Rochie Office Bleumarin',
          title: 'Rochie business cu croială dreaptă',
          image: '../images/4.jpg'
        },
        {
          id: 5,
          name: 'Rochie de Bal Roșie',
          title: 'Rochie lungă cu decolteu în V',
          image: '../images/5.jpg'
        },
        {
          id: 6,
          name: 'Rochie Casual Tricotată',
          title: 'Rochie lejeră din tricot, perfectă pentru toamnă',
          image: '../images/6.jpg'
        },
        {
          id: 7,
          name: 'Rochie Cocktail Verde Smarald',
          title: 'Rochie midi cu talie accentuată și fustă cloș',
          image: '../images/7.jpg'
        },
        {
          id: 8,
          name: 'Rochie de Nuntă Aurie',
          title: 'Rochie sofisticată cu broderie fină',
          image: '../images/8.jpg'
        },
        {
          id: 9,
          name: 'Rochie Boho Chic',
          title: 'Rochie lungă cu detalii brodate',
          image: '../images/9.jpg'
        },
        {
          id: 10,
          name: 'Rochie Asimetrică Neagră',
          title: 'Rochie modernă cu croială unică',
          image: '../images/10.jpg'
        },
        {
          id: 11,
          name: 'Rochie Roz Pudrat',
          title: 'Rochie feminină cu volane delicate',
          image: '../images/11.jpg'
        },
        {
          id: 12,
          name: 'Rochie Satinată Bleu',
          title: 'Rochie de ocazie cu textură fină',
          image: '../images/12.jpg'
        }
      ];

      
      this.dataProvider = new MutableArrayDataProvider(this.data, {
        keyAttributes: 'id'
    });

    let resizeTimeout;
const resizeObserver = new ResizeObserver(() => {
    if (resizeTimeout) clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Handle the resize event here
    }, 100);
});

      
      this.connected = () => {
        accUtils.announce('Products page loaded.', 'assertive');
        document.title = "Products";
        // Implement further logic if needed
      };

      /**
       * Optional ViewModel method invoked after the View is disconnected from the DOM.
       */
      this.disconnected = () => {
        // Implement if needed
      };

      /**
       * Optional ViewModel method invoked after transition to the new View is complete.
       * That includes any possible animation between the old and the new View.
       */
      this.transitionCompleted = () => {
        // Implement if needed
      };
    }

    /*
     * Returns an instance of the ViewModel providing one instance of the ViewModel. If needed,
     * return a constructor for the ViewModel so that the ViewModel is constructed
     * each time the view is displayed.
     */
    return ProductsViewModel;
  }
);
