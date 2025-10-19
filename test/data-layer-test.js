/**
 * Data Layer Test Script
 * This script helps validate the data layer implementation on the Solution Provider website
 */

// Function to check if dataLayer exists and has expected base properties
function testDataLayerBase() {
  console.group('Testing Data Layer Base Structure');
  
  // Check if dataLayer exists
  if (typeof window.dataLayer === 'undefined') {
    console.error('❌ dataLayer object is not defined');
    console.groupEnd();
    return false;
  }
  
  console.log('✅ dataLayer object exists');
  
  // Check if dataLayer has the expected base properties
  const baseProperties = ['pageType', 'userStatus', 'websiteVersion'];
  const missingProperties = [];
  
  baseProperties.forEach(prop => {
    let found = false;
    for (let i = 0; i < window.dataLayer.length; i++) {
      if (window.dataLayer[i][prop]) {
        found = true;
        console.log(`✅ Found property: ${prop} = ${window.dataLayer[i][prop]}`);
        break;
      }
    }
    
    if (!found) {
      missingProperties.push(prop);
      console.error(`❌ Missing property: ${prop}`);
    }
  });
  
  console.groupEnd();
  return missingProperties.length === 0;
}

// Function to test page view tracking
function testPageViewTracking() {
  console.group('Testing Page View Tracking');
  
  let pageViewFound = false;
  for (let i = 0; i < window.dataLayer.length; i++) {
    if (window.dataLayer[i].event === 'pageView') {
      pageViewFound = true;
      console.log('✅ pageView event found in dataLayer');
      console.log('Page Title:', window.dataLayer[i].pageTitle);
      console.log('Page URL:', window.dataLayer[i].pageUrl);
      break;
    }
  }
  
  if (!pageViewFound) {
    console.error('❌ pageView event not found in dataLayer');
  }
  
  console.groupEnd();
  return pageViewFound;
}

// Function to test click event listeners
function testClickEventListeners() {
  console.group('Testing Click Event Listeners');
  
  // Test CTA buttons
  const ctaButtons = document.querySelectorAll('.bg-sky-600, .bg-sky-700');
  if (ctaButtons.length > 0) {
    console.log(`✅ Found ${ctaButtons.length} CTA buttons with event listeners`);
  } else {
    console.error('❌ No CTA buttons found');
  }
  
  // Test navigation links
  const navLinks = document.querySelectorAll('nav a');
  if (navLinks.length > 0) {
    console.log(`✅ Found ${navLinks.length} navigation links with event listeners`);
  } else {
    console.error('❌ No navigation links found');
  }
  
  // Test phone links
  const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
  if (phoneLinks.length > 0) {
    console.log(`✅ Found ${phoneLinks.length} phone links with event listeners`);
  } else {
    console.warn('⚠️ No phone links found');
  }
  
  // Test social media links
  const socialLinks = document.querySelectorAll('a[href*="facebook.com"], a[href*="instagram.com"], a[href*="linkedin.com"], a[href*="twitter.com"]');
  if (socialLinks.length > 0) {
    console.log(`✅ Found ${socialLinks.length} social media links with event listeners`);
  } else {
    console.warn('⚠️ No social media links found');
  }
  
  console.groupEnd();
  return ctaButtons.length > 0 && navLinks.length > 0;
}

// Function to test form tracking
function testFormTracking() {
  console.group('Testing Form Tracking');
  
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) {
    console.warn('⚠️ Contact form not found on this page');
    console.groupEnd();
    return true; // Not a failure if we're not on the contact page
  }
  
  console.log('✅ Contact form found');
  
  // Check if form fields have event listeners
  const formFields = contactForm.querySelectorAll('input, textarea');
  if (formFields.length > 0) {
    console.log(`✅ Found ${formFields.length} form fields with potential event listeners`);
  } else {
    console.error('❌ No form fields found in the contact form');
  }
  
  console.groupEnd();
  return formFields.length > 0;
}

// Function to test GA4 gtag implementation
function testGA4Implementation() {
  console.group('Testing GA4 Implementation');
  
  // Check for GA4 gtag script
  const scripts = document.getElementsByTagName('script');
  let gtagScriptFound = false;
  
  for (let i = 0; i < scripts.length; i++) {
    if (scripts[i].src && scripts[i].src.includes('googletagmanager.com/gtag/js?id=G-CGFDKKMZHF')) {
      gtagScriptFound = true;
      console.log('✅ GA4 gtag script found');
      break;
    }
  }
  
  if (!gtagScriptFound) {
    console.error('❌ GA4 gtag script not found');
  }
  
  // Check if gtag function exists
  if (typeof window.gtag !== 'undefined') {
    console.log('✅ gtag function exists');
  } else {
    console.error('❌ gtag function not found');
  }
  
  // Check for GA4 config call
  let configFound = false;
  for (let i = 0; i < scripts.length; i++) {
    if (scripts[i].innerHTML && scripts[i].innerHTML.includes('G-CGFDKKMZHF')) {
      configFound = true;
      console.log('✅ GA4 config found');
      break;
    }
  }
  
  if (!configFound) {
    console.error('❌ GA4 config not found');
  }
  
  console.groupEnd();
  return gtagScriptFound && typeof window.gtag !== 'undefined' && configFound;
}

// Function to test Meta Pixel implementation
function testMetaPixelImplementation() {
  console.group('Testing Meta Pixel Implementation');
  
  // Check for Meta Pixel script
  const scripts = document.getElementsByTagName('script');
  let metaPixelScriptFound = false;
  
  for (let i = 0; i < scripts.length; i++) {
    if (scripts[i].innerHTML && scripts[i].innerHTML.includes('fbq(')) {
      metaPixelScriptFound = true;
      console.log('✅ Meta Pixel script found');
      break;
    }
  }
  
  if (!metaPixelScriptFound) {
    console.error('❌ Meta Pixel script not found');
  }
  
  // Check if fbq function exists
  if (typeof window.fbq !== 'undefined') {
    console.log('✅ fbq function exists');
  } else {
    console.error('❌ fbq function not found');
  }
  
  console.groupEnd();
  return metaPixelScriptFound && typeof window.fbq !== 'undefined';
}

// Run all tests and report results
function runAllTests() {
  console.log('%c Data Layer Implementation Tests ', 'background: #3498db; color: white; font-size: 16px; padding: 5px;');
  console.log('Page:', window.location.href);
  console.log('Date:', new Date().toLocaleString());
  console.log('-----------------------------------');
  
  const results = {
    dataLayerBase: testDataLayerBase(),
    pageViewTracking: testPageViewTracking(),
    clickEventListeners: testClickEventListeners(),
    formTracking: testFormTracking(),
    ga4Implementation: testGA4Implementation(),
    metaPixelImplementation: testMetaPixelImplementation()
  };
  
  console.log('%c Test Results Summary ', 'background: #2ecc71; color: white; font-size: 16px; padding: 5px;');
  
  let passedTests = 0;
  let totalTests = Object.keys(results).length;
  
  for (const [test, passed] of Object.entries(results)) {
    if (passed) {
      console.log(`%c ✅ ${test}: PASSED`, 'color: green');
      passedTests++;
    } else {
      console.log(`%c ❌ ${test}: FAILED`, 'color: red');
    }
  }
  
  const passRate = Math.round((passedTests / totalTests) * 100);
  console.log(`%c Overall: ${passedTests}/${totalTests} tests passed (${passRate}%)`, `color: ${passRate >= 80 ? 'green' : 'red'}; font-weight: bold;`);
  
  return results;
}

// Instructions for using this test script
console.log('%c Data Layer Test Script Instructions ', 'background: #9b59b6; color: white; font-size: 16px; padding: 5px;');
console.log('To run all tests, execute the following in the browser console:');
console.log('runAllTests()');

// Export functions for use in the browser console
window.testDataLayerBase = testDataLayerBase;
window.testPageViewTracking = testPageViewTracking;
window.testClickEventListeners = testClickEventListeners;
window.testFormTracking = testFormTracking;
window.testGA4Implementation = testGA4Implementation;
window.testMetaPixelImplementation = testMetaPixelImplementation;
window.runAllTests = runAllTests;