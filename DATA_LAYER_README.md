# Data Layer Implementation Guide

## Overview

This document provides information about the data layer implementation for the Solution Provider website. The data layer is used to track user interactions and send data to Google Analytics 4 (GA4), Meta Pixel, and server-side tracking endpoints.

## Data Layer Structure

The data layer is implemented using the standard `dataLayer` object from Google Analytics. It is initialized on each page with basic page information and then populated with events as users interact with the website.

### Base Data Layer

Each page initializes the data layer with the following information:

```javascript
window.dataLayer = window.dataLayer || [];
dataLayer.push({
	pageType: '[page type]', // home, services, portfolio, contact, etc.
	userStatus: 'visitor',
	websiteVersion: '1.0',
});
```

## Tracked Events

### Page Views

Tracked automatically when a page loads:

```javascript
dataLayer.push({
	event: 'pageView',
	pageTitle: document.title,
	pageUrl: window.location.href,
});
```

### Form Interactions

#### Form Submission

```javascript
dataLayer.push({
	event: 'formSubmission',
	formType: 'contact',
	formId: 'contactForm',
	formData: {
		name: '[name value]',
		email: '[email value]',
		phone: '[phone value]',
		projectLocation: '[location value]',
		budget: '[budget value]',
		contactPreference: '[preference value]',
	},
});
```

#### Form Field Interaction

```javascript
dataLayer.push({
	event: 'formInteraction',
	formType: 'contact',
	formId: 'contactForm',
	fieldName: '[field name]',
	interactionType: 'focus',
});
```

### User Interactions

#### CTA Button Clicks

```javascript
dataLayer.push({
	event: 'ctaClick',
	ctaText: '[button text]',
	ctaUrl: '[button url]',
	ctaLocation: 'body',
});
```

#### Navigation Clicks

```javascript
dataLayer.push({
	event: 'navigationClick',
	linkText: '[link text]',
	linkUrl: '[link url]',
	linkLocation: 'navigation',
});
```

#### Phone Number Clicks

```javascript
dataLayer.push({
	event: 'phoneClick',
	phoneNumber: '[phone number]',
	linkLocation: '[section id]',
});
```

#### Social Media Clicks

```javascript
dataLayer.push({
	event: 'socialClick',
	socialPlatform: '[platform]', // facebook, instagram, linkedin, twitter
	socialUrl: '[url]',
});
```

#### Section Views

```javascript
dataLayer.push({
	event: 'sectionView',
	sectionName: '[section name]',
	sectionId: '[section id]',
});
```

## Google Analytics 4 Setup

The Google Analytics 4 (GA4) gtag is implemented on all pages with the measurement ID `G-CGFDKKMZHF`. This is the actual GA4 measurement ID provided by Google.

### GA4 Configuration

1. The gtag.js library is loaded asynchronously on all pages
2. The dataLayer is initialized with base page information
3. Custom events are automatically tracked through the dataLayer
4. Enhanced measurement features are available through the GA4 interface
5. No additional GTM container setup is required as we're using direct GA4 implementation

## Meta Pixel Implementation

The Meta Pixel is implemented directly on the pages with the Pixel ID `123456789012345`. You should replace this with your actual Meta Pixel ID.

### Server-Side Tracking

A server-side tracking endpoint is available at `/server/tracking-endpoint.js`. This is a placeholder implementation that needs to be deployed on a Node.js server. The endpoint handles:

- Server-side Meta Pixel events
- Server-side Google Analytics 4 events

## Implementation Notes

- The data layer is initialized in the head of each HTML page
- Event tracking is implemented in the scripts.js file
- Form tracking is implemented for the contact form
- Click tracking is implemented for navigation links, CTA buttons, phone numbers, and social media links

## Testing

To test the data layer implementation:

1. Install the Google Analytics Debugger Chrome extension
2. Use the GA4 DebugView in your Google Analytics property
3. Navigate through the website and verify that events are being triggered correctly
4. Check the Meta Pixel Helper Chrome extension to verify Meta Pixel events
5. Use the browser console to debug data layer events: `console.log(window.dataLayer)`
6. Run the included test script: `runAllTests()` in the browser console

## Customization

To customize the data layer implementation:

1. The GA4 measurement ID `G-CGFDKKMZHF` is already configured in all HTML files
2. Update the Meta Pixel ID in all HTML files if you have a different one
3. Modify the event tracking in scripts.js to track additional events
4. Update the server-side tracking endpoint with your actual API keys and endpoints
5. Configure custom events and conversions in your GA4 property interface
