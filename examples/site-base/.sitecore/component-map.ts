// Below are built-in components that are available in the app, it's recommended to keep them as is

import { BYOCServerWrapper, NextjsContentSdkComponent, FEaaSServerWrapper } from '@sitecore-content-sdk/nextjs';
import { Form } from '@sitecore-content-sdk/nextjs';

// end of built-in components
import * as zipcodemodaldev from 'src/components/zipcode-modal/zipcode-modal.dev';
import * as VerticalImageAccordion from 'src/components/vertical-image-accordion/VerticalImageAccordion';
import * as verticalimageaccordionprops from 'src/components/vertical-image-accordion/vertical-image-accordion.props';
import * as VariantContent from 'src/components/variant-content/VariantContent';
import * as variantcontentprops from 'src/components/variant-content/variant-content.props';
import * as variantcontentfields from 'src/components/variant-content/variant-content.fields';
import * as ServiceListing from 'src/components/uiim/services/ServiceListing';
import * as servicelistingprops from 'src/components/uiim/services/service-listing.props';
import * as servicelistingmodel from 'src/components/uiim/services/service-listing.model';
import * as ProductDetail from 'src/components/uiim/products/ProductDetail';
import * as ProductCarousel from 'src/components/uiim/products/ProductCarousel';
import * as productdetailprops from 'src/components/uiim/products/product-detail.props';
import * as productcarouselprops from 'src/components/uiim/products/product-carousel.props';
import * as NewsListing from 'src/components/uiim/news/NewsListing';
import * as PhysicianListing from 'src/components/uiim/locations/PhysicianListing';
import * as PhysicianDetail from 'src/components/uiim/locations/PhysicianDetail';
import * as LocationListingMapdev from 'src/components/uiim/locations/LocationListingMap.dev';
import * as LocationListing from 'src/components/uiim/locations/LocationListing';
import * as HospitalDetail from 'src/components/uiim/locations/HospitalDetail';
import * as CareerListing from 'src/components/uiim/lawyers/CareerListing';
import * as careerlistingprops from 'src/components/uiim/lawyers/career-listing.props';
import * as BioListing from 'src/components/uiim/lawyers/BioListing';
import * as BioDetail from 'src/components/uiim/lawyers/BioDetail';
import * as biorelatedcontent from 'src/components/uiim/lawyers/bio-related-content';
import * as biodetailprops from 'src/components/uiim/lawyers/bio-detail.props';
import * as BlogListing from 'src/components/uiim/insights/BlogListing';
import * as bloglistingfacets from 'src/components/uiim/insights/blog-listing.facets';
import * as SplitFeature from 'src/components/uiim/global-elements/SplitFeature';
import * as ListingBlock from 'src/components/uiim/global-elements/ListingBlock';
import * as LinkColumnsBand from 'src/components/uiim/global-elements/LinkColumnsBand';
import * as IconLinkBar from 'src/components/uiim/global-elements/IconLinkBar';
import * as HeroQuickLinks from 'src/components/uiim/global-elements/HeroQuickLinks';
import * as ButtonRow from 'src/components/uiim/global-elements/ButtonRow';
import * as EventListing from 'src/components/uiim/events/EventListing';
import * as EventDetail from 'src/components/uiim/events/EventDetail';
import * as ProgramDetail from 'src/components/uiim/education/ProgramDetail';
import * as MediaCanvas from 'src/components/uiim/banners/MediaCanvas';
import * as HeroCarousel from 'src/components/uiim/banners/HeroCarousel';
import * as LcmcAppointmentScheduler from 'src/components/uiim/appointments/LcmcAppointmentScheduler';
import * as TopicListing from 'src/components/topic-listing/TopicListing';
import * as TopicItemdev from 'src/components/topic-listing/TopicItem.dev';
import * as topiclistingprops from 'src/components/topic-listing/topic-listing.props';
import * as themeproviderdev from 'src/components/theme-provider/theme-provider.dev';
import * as ApplySiteTheme from 'src/components/theme/ApplySiteTheme';
import * as TextBannerTextTopdev from 'src/components/text-banner/TextBannerTextTop.dev';
import * as TextBannerDefaultdev from 'src/components/text-banner/TextBannerDefault.dev';
import * as TextBannerBlueTitleRightdev from 'src/components/text-banner/TextBannerBlueTitleRight.dev';
import * as TextBanner02dev from 'src/components/text-banner/TextBanner02.dev';
import * as TextBanner01dev from 'src/components/text-banner/TextBanner01.dev';
import * as TextBanner from 'src/components/text-banner/TextBanner';
import * as textbannerprops from 'src/components/text-banner/text-banner.props';
import * as TestimonialCarouselItem from 'src/components/testimonial-carousel/TestimonialCarouselItem';
import * as TestimonialCarousel from 'src/components/testimonial-carousel/TestimonialCarousel';
import * as testimonialcarouselprops from 'src/components/testimonial-carousel/testimonial-carousel.props';
import * as TopicIconChip from 'src/components/taxonomy/TopicIconChip';
import * as Title from 'src/components/sxa/Title';
import * as RowSplitter from 'src/components/sxa/RowSplitter';
import * as RichText from 'src/components/sxa/RichText';
import * as Promo from 'src/components/sxa/Promo';
import * as PartialDesignDynamicPlaceholder from 'src/components/sxa/PartialDesignDynamicPlaceholder';
import * as PageContent from 'src/components/sxa/PageContent';
import * as NavigationMenuToggleclient from 'src/components/sxa/NavigationMenuToggle.client';
import * as NavigationListclient from 'src/components/sxa/NavigationList.client';
import * as Navigation from 'src/components/sxa/Navigation';
import * as LinkList from 'src/components/sxa/LinkList';
import * as Image from 'src/components/sxa/Image';
import * as ContentBlock from 'src/components/sxa/ContentBlock';
import * as Container from 'src/components/sxa/Container';
import * as ColumnSplitter from 'src/components/sxa/ColumnSplitter';
import * as ButtonNavigationclient from 'src/components/sxa/ButtonNavigation.client';
import * as SubscriptionBanner from 'src/components/subscription-banner/SubscriptionBanner';
import * as subscriptionbannerprops from 'src/components/subscription-banner/subscription-banner.props';
import * as SubmissionFormDefaultdev from 'src/components/submission-form/SubmissionFormDefault.dev';
import * as SubmissionFormCentereddev from 'src/components/submission-form/SubmissionFormCentered.dev';
import * as SubmissionForm from 'src/components/submission-form/SubmissionForm';
import * as submissionformprops from 'src/components/submission-form/submission-form.props';
import * as StructuredData from 'src/components/structured-data/StructuredData';
import * as SlideCarouseldev from 'src/components/slide-carousel/SlideCarousel.dev';
import * as slidecarouselprops from 'src/components/slide-carousel/slide-carousel.props';
import * as Video from 'src/components/site-three/Video';
import * as version4megamenu from 'src/components/site-three/version4-mega-menu';
import * as TextSlider from 'src/components/site-three/TextSlider';
import * as SignupBanner from 'src/components/site-three/SignupBanner';
import * as ProductPageHeader from 'src/components/site-three/ProductPageHeader';
import * as ProductComparison from 'src/components/site-three/ProductComparison';
import * as PageHeaderST from 'src/components/site-three/PageHeaderST';
import * as MultiPromo from 'src/components/site-three/MultiPromo';
import * as MobileMenuWrapper from 'src/components/site-three/MobileMenuWrapper';
import * as MegaMenuItemWrapper from 'src/components/site-three/MegaMenuItemWrapper';
import * as MegaMenuItem from 'src/components/site-three/MegaMenuItem';
import * as MegaMenuCascade from 'src/components/site-three/MegaMenuCascade';
import * as ImageCarousel from 'src/components/site-three/ImageCarousel';
import * as ImageBanner from 'src/components/site-three/ImageBanner';
import * as HeroST from 'src/components/site-three/HeroST';
import * as HeaderSTAuthControls from 'src/components/site-three/HeaderSTAuthControls';
import * as HeaderST from 'src/components/site-three/HeaderST';
import * as FooterST from 'src/components/site-three/FooterST';
import * as FeatureBanner from 'src/components/site-three/FeatureBanner';
import * as AccordionBlock from 'src/components/site-three/AccordionBlock';
import * as SiteMetadata from 'src/components/site-metadata/SiteMetadata';
import * as sitemetadataprops from 'src/components/site-metadata/site-metadata.props';
import * as SecondaryNavigation from 'src/components/secondary-navigation/SecondaryNavigation';
import * as secondarynavigationprops from 'src/components/secondary-navigation/secondary-navigation.props';
import * as SearchResults from 'src/components/search-results/SearchResults';
import * as data from 'src/components/search-results/data';
import * as SearchExperienceLoadMore from 'src/components/search-experience/SearchExperience.LoadMore';
import * as SearchExperience from 'src/components/search-experience/SearchExperience';
import * as SitecoreSearchResults from 'src/components/search/SitecoreSearchResults';
import * as RichTextBlock from 'src/components/rich-text-block/RichTextBlock';
import * as richtextblockprops from 'src/components/rich-text-block/rich-text-block.props';
import * as PulseAssistant from 'src/components/pulse-assistant/PulseAssistant';
import * as PromoImageTitlePartialOverlaydev from 'src/components/promo-image/PromoImageTitlePartialOverlay.dev';
import * as PromoImageRightdev from 'src/components/promo-image/PromoImageRight.dev';
import * as PromoImageMiddledev from 'src/components/promo-image/PromoImageMiddle.dev';
import * as PromoImageLeftdev from 'src/components/promo-image/PromoImageLeft.dev';
import * as PromoImageDefaultdev from 'src/components/promo-image/PromoImageDefault.dev';
import * as PromoImage from 'src/components/promo-image/PromoImage';
import * as promoimageprops from 'src/components/promo-image/promo-image.props';
import * as PromoBlock from 'src/components/promo-block/PromoBlock';
import * as promoblockprops from 'src/components/promo-block/promo-block.props';
import * as PromoAnimatedImageRightdev from 'src/components/promo-animated/PromoAnimatedImageRight.dev';
import * as PromoAnimatedDefaultdev from 'src/components/promo-animated/PromoAnimatedDefault.dev';
import * as PromoAnimated from 'src/components/promo-animated/PromoAnimated';
import * as promoanimatedutil from 'src/components/promo-animated/promo-animated.util';
import * as promoanimatedprops from 'src/components/promo-animated/promo-animated.props';
import * as ProductListingThreeUpdev from 'src/components/product-listing/ProductListingThreeUp.dev';
import * as ProductListingSliderdev from 'src/components/product-listing/ProductListingSlider.dev';
import * as ProductListingDefaultdev from 'src/components/product-listing/ProductListingDefault.dev';
import * as ProductListingCarddev from 'src/components/product-listing/ProductListingCard.dev';
import * as ProductListing from 'src/components/product-listing/ProductListing';
import * as productlistingprops from 'src/components/product-listing/product-listing.props';
import * as productlistingdictionary from 'src/components/product-listing/product-listing.dictionary';
import * as PortalPageDetail from 'src/components/portal-page-detail/PortalPageDetail';
import * as portalpagedetailprops from 'src/components/portal-page-detail/portal-page-detail.props';
import * as PortalHubViewclient from 'src/components/portal-hub/PortalHubView.client';
import * as PortalHub from 'src/components/portal-hub/PortalHub';
import * as portalhubprops from 'src/components/portal-hub/portal-hub.props';
import * as portaldev from 'src/components/portal/portal.dev';
import * as PageHeaderFiftyFiftydev from 'src/components/page-header/PageHeaderFiftyFifty.dev';
import * as PageHeaderDefaultdev from 'src/components/page-header/PageHeaderDefault.dev';
import * as PageHeaderCentereddev from 'src/components/page-header/PageHeaderCentered.dev';
import * as PageHeaderBlueTextdev from 'src/components/page-header/PageHeaderBlueText.dev';
import * as PageHeaderBlueBackgrounddev from 'src/components/page-header/PageHeaderBlueBackground.dev';
import * as PageHeader from 'src/components/page-header/PageHeader';
import * as pageheaderprops from 'src/components/page-header/page-header.props';
import * as MultiPromoTabs from 'src/components/multi-promo-tabs/MultiPromoTabs';
import * as MultiPromoTabdev from 'src/components/multi-promo-tabs/MultiPromoTab.dev';
import * as multipromotabsprops from 'src/components/multi-promo-tabs/multi-promo-tabs.props';
import * as modetoggledev from 'src/components/mode-toggle/mode-toggle.dev';
import * as MediaSectiondev from 'src/components/media-section/MediaSection.dev';
import * as mediasectionprops from 'src/components/media-section/media-section.props';
import * as MainNav from 'src/components/main-nav/MainNav';
import * as mainnavprops from 'src/components/main-nav/main-nav.props';
import * as meteors from 'src/components/magicui/meteors';
import * as LogoTabs from 'src/components/logo-tabs/LogoTabs';
import * as LogoItem from 'src/components/logo-tabs/LogoItem';
import * as logotabsprops from 'src/components/logo-tabs/logo-tabs.props';
import * as logoprops from 'src/components/logo/logo.props';
import * as Logodev from 'src/components/logo/Logo.dev';
import * as worldmaputils from 'src/components/location-search/world-map.utils';
import * as worldlanddata from 'src/components/location-search/world-land.data';
import * as utils from 'src/components/location-search/utils';
import * as LocationSearchVersion2dev from 'src/components/location-search/LocationSearchVersion2.dev';
import * as LocationSearchVersion1dev from 'src/components/location-search/LocationSearchVersion1.dev';
import * as LocationSearchTitleZipCentereddev from 'src/components/location-search/LocationSearchTitleZipCentered.dev';
import * as LocationSearchMapTopAllCentereddev from 'src/components/location-search/LocationSearchMapTopAllCentered.dev';
import * as LocationSearchMapRightTitleZipCentereddev from 'src/components/location-search/LocationSearchMapRightTitleZipCentered.dev';
import * as LocationSearchMapRightdev from 'src/components/location-search/LocationSearchMapRight.dev';
import * as LocationSearchItemdev from 'src/components/location-search/LocationSearchItem.dev';
import * as LocationSearchDefaultdev from 'src/components/location-search/LocationSearchDefault.dev';
import * as LocationSearch from 'src/components/location-search/LocationSearch';
import * as locationsearchprops from 'src/components/location-search/location-search.props';
import * as locationsearchitemprops from 'src/components/location-search/location-search-item.props';
import * as locationfootprintutils from 'src/components/location-search/location-footprint.utils';
import * as GoogleMapdev from 'src/components/location-search/GoogleMap.dev';
import * as googlemapsprops from 'src/components/location-search/google-maps.props';
import * as FootprintWorldMapdev from 'src/components/location-search/FootprintWorldMap.dev';
import * as FootprintGoogleMapdev from 'src/components/location-search/FootprintGoogleMap.dev';
import * as FootprintGlobalMapdev from 'src/components/location-search/FootprintGlobalMap.dev';
import * as KnowledgeListing from 'src/components/knowledge-listing/KnowledgeListing';
import * as knowledgelistingprops from 'src/components/knowledge-listing/knowledge-listing.props';
import * as knowledgelistingfields from 'src/components/knowledge-listing/knowledge-listing.fields';
import * as KnowledeVariant from 'src/components/knowlede-variant/KnowledeVariant';
import * as knowledevariantprops from 'src/components/knowlede-variant/knowlede-variant.props';
import * as KmArticleContent from 'src/components/km-article-content/KmArticleContent';
import * as kmarticlecontentprops from 'src/components/km-article-content/km-article-content.props';
import * as kmarticlecontentfields from 'src/components/km-article-content/km-article-content.fields';
import * as ImageGalleryNoSpacingdev from 'src/components/image-gallery/ImageGalleryNoSpacing.dev';
import * as ImageGalleryGriddev from 'src/components/image-gallery/ImageGalleryGrid.dev';
import * as ImageGalleryFiftyFiftydev from 'src/components/image-gallery/ImageGalleryFiftyFifty.dev';
import * as ImageGalleryFeaturedImagedev from 'src/components/image-gallery/ImageGalleryFeaturedImage.dev';
import * as ImageGallerydev from 'src/components/image-gallery/ImageGallery.dev';
import * as ImageGallery from 'src/components/image-gallery/ImageGallery';
import * as imagegalleryprops from 'src/components/image-gallery/image-gallery.props';
import * as nextImageSrcdev from 'src/components/image/nextImageSrc.dev';
import * as ImageWrapperdev from 'src/components/image/ImageWrapper.dev';
import * as ImageWrapperclient from 'src/components/image/ImageWrapper.client';
import * as ImageBlock from 'src/components/image/ImageBlock';
import * as imageprops from 'src/components/image/image.props';
import * as imageoptimizationcontext from 'src/components/image/image-optimization.context';
import * as Icon from 'src/components/icon/Icon';
import * as YoutubeIcondev from 'src/components/icon/svg/YoutubeIcon.dev';
import * as TwitterIcondev from 'src/components/icon/svg/TwitterIcon.dev';
import * as signaldev from 'src/components/icon/svg/signal.dev';
import * as playdev from 'src/components/icon/svg/play.dev';
import * as LinkedInIcondev from 'src/components/icon/svg/LinkedInIcon.dev';
import * as lineplaydev from 'src/components/icon/svg/line-play.dev';
import * as InternalIcondev from 'src/components/icon/svg/InternalIcon.dev';
import * as InstagramIcondev from 'src/components/icon/svg/InstagramIcon.dev';
import * as FileIcondev from 'src/components/icon/svg/FileIcon.dev';
import * as FacebookIcondev from 'src/components/icon/svg/FacebookIcon.dev';
import * as ExternalIcondev from 'src/components/icon/svg/ExternalIcon.dev';
import * as EmailIcondev from 'src/components/icon/svg/EmailIcon.dev';
import * as diversitydev from 'src/components/icon/svg/diversity.dev';
import * as crossarrowsdev from 'src/components/icon/svg/cross-arrows.dev';
import * as communitiesdev from 'src/components/icon/svg/communities.dev';
import * as arrowuprightdev from 'src/components/icon/svg/arrow-up-right.dev';
import * as arrowrightdev from 'src/components/icon/svg/arrow-right.dev';
import * as arrowleftdev from 'src/components/icon/svg/arrow-left.dev';
import * as HtmlSnippetBlock from 'src/components/html-snippet-block/HtmlSnippetBlock';
import * as htmlsnippetblockprops from 'src/components/html-snippet-block/html-snippet-block.props';
import * as HeroImageRightdev from 'src/components/hero/HeroImageRight.dev';
import * as HeroImageBottomInsetdev from 'src/components/hero/HeroImageBottomInset.dev';
import * as HeroImageBottomdev from 'src/components/hero/HeroImageBottom.dev';
import * as HeroImageBackgrounddev from 'src/components/hero/HeroImageBackground.dev';
import * as HeroDefaultdev from 'src/components/hero/HeroDefault.dev';
import * as Hero from 'src/components/hero/Hero';
import * as heroprops from 'src/components/hero/hero.props';
import * as herodictionary from 'src/components/hero/hero.dictionary';
import * as GlobalHeaderDefaultdev from 'src/components/global-header/GlobalHeaderDefault.dev';
import * as GlobalHeaderCentereddev from 'src/components/global-header/GlobalHeaderCentered.dev';
import * as GlobalHeader from 'src/components/global-header/GlobalHeader';
import * as globalheaderprops from 'src/components/global-header/global-header.props';
import * as GlobalFooterDefaultdev from 'src/components/global-footer/GlobalFooterDefault.dev';
import * as GlobalFooterBlueCompactdev from 'src/components/global-footer/GlobalFooterBlueCompact.dev';
import * as GlobalFooterBlueCentereddev from 'src/components/global-footer/GlobalFooterBlueCentered.dev';
import * as GlobalFooterBlackLargedev from 'src/components/global-footer/GlobalFooterBlackLarge.dev';
import * as GlobalFooterBlackCompactdev from 'src/components/global-footer/GlobalFooterBlackCompact.dev';
import * as GlobalFooter from 'src/components/global-footer/GlobalFooter';
import * as globalfooterprops from 'src/components/global-footer/global-footer.props';
import * as globalfooterdictionary from 'src/components/global-footer/global-footer.dictionary';
import * as FooterNavigationColumndev from 'src/components/global-footer/FooterNavigationColumn.dev';
import * as FooterNavigationColumn from 'src/components/global-footer/FooterNavigationColumn';
import * as ZipcodeSearchFormdev from 'src/components/forms/zipcode/ZipcodeSearchForm.dev';
import * as zipcodesearchformprops from 'src/components/forms/zipcode/zipcode-search-form.props';
import * as successcompactdev from 'src/components/forms/success/success-compact.dev';
import * as SubmitInfoFormdev from 'src/components/forms/submitinfo/SubmitInfoForm.dev';
import * as submitinfoformprops from 'src/components/forms/submitinfo/submit-info-form.props';
import * as submitinfoformdictionary from 'src/components/forms/submitinfo/submit-info-form.dictionary';
import * as EmailSignupFormdev from 'src/components/forms/email/EmailSignupForm.dev';
import * as emailsignupformprops from 'src/components/forms/email/email-signup-form.props';
import * as FooterNavigationCalloutdev from 'src/components/footer-navigation-callout/FooterNavigationCallout.dev';
import * as footernavigationcalloutprops from 'src/components/footer-navigation-callout/footer-navigation-callout.props';
import * as floatingdockdev from 'src/components/floating-dock/floating-dock.dev';
import * as Flexdev from 'src/components/flex/Flex.dev';
import * as FAQListing from 'src/components/faq-listing/FAQListing';
import * as faqlistingprops from 'src/components/faq-listing/faq-listing.props';
import * as DownloadList from 'src/components/download-list/DownloadList';
import * as downloadlistprops from 'src/components/download-list/download-list.props';
import * as downloadlistfields from 'src/components/download-list/download-list.fields';
import * as CtaBanner from 'src/components/cta-banner/CtaBanner';
import * as ctabannerprops from 'src/components/cta-banner/cta-banner.props';
import * as ContentSdkRichText from 'src/components/content-sdk-rich-text/ContentSdkRichText';
import * as containerutil from 'src/components/container/container.util';
import * as containerprops from 'src/components/container/container.props';
import * as ContainerFullWidth from 'src/components/container/container-full-width/ContainerFullWidth';
import * as containerfullwidthprops from 'src/components/container/container-full-width/container-full-width.props';
import * as ContainerFullBleed from 'src/components/container/container-full-bleed/ContainerFullBleed';
import * as containerfullbleedprops from 'src/components/container/container-full-bleed/container-full-bleed.props';
import * as Container7030 from 'src/components/container/container-7030/Container7030';
import * as container7030props from 'src/components/container/container-7030/container-7030.props';
import * as Container70 from 'src/components/container/container-70/Container70';
import * as container70props from 'src/components/container/container-70/container-70.props';
import * as Container6321 from 'src/components/container/container-6321/Container6321';
import * as Container6040 from 'src/components/container/container-6040/Container6040';
import * as container6040props from 'src/components/container/container-6040/container-6040.props';
import * as Container5050 from 'src/components/container/container-5050/Container5050';
import * as container5050props from 'src/components/container/container-5050/container-5050.props';
import * as Container4060 from 'src/components/container/container-4060/Container4060';
import * as container4060props from 'src/components/container/container-4060/container-4060.props';
import * as Container3070 from 'src/components/container/container-3070/Container3070';
import * as container3070props from 'src/components/container/container-3070/container-3070.props';
import * as Container303030 from 'src/components/container/container-303030/Container303030';
import * as container303030props from 'src/components/container/container-303030/container-303030.props';
import * as Container25252525 from 'src/components/container/container-25252525/Container25252525';
import * as Testimonials from 'src/components/component-library/Testimonials';
import * as TeamSection from 'src/components/component-library/TeamSection';
import * as StatsSection from 'src/components/component-library/StatsSection';
import * as ProductsSection from 'src/components/component-library/ProductsSection';
import * as PlaceholderTabs from 'src/components/component-library/PlaceholderTabs';
import * as NewsletterSection from 'src/components/component-library/NewsletterSection';
import * as logocloud from 'src/components/component-library/logo-cloud';
import * as Header from 'src/components/component-library/Header';
import * as FeaturesSection from 'src/components/component-library/FeaturesSection';
import * as FAQ from 'src/components/component-library/FAQ';
import * as ContactSection from 'src/components/component-library/ContactSection';
import * as CLHero from 'src/components/component-library/CLHero';
import * as CallToAction from 'src/components/component-library/CallToAction';
import * as Carousel from 'src/components/carousel/Carousel';
import * as cardspotlightdev from 'src/components/card-spotlight/card-spotlight.dev';
import * as cardprops from 'src/components/card/card.props';
import * as Carddev from 'src/components/card/Card.dev';
import * as ButtonComponent from 'src/components/button-component/ButtonComponent';
import * as Breadcrumbs from 'src/components/breadcrumbs/Breadcrumbs';
import * as breadcrumbsprops from 'src/components/breadcrumbs/breadcrumbs.props';
import * as BackgroundThumbnaildev from 'src/components/background-thumbnail/BackgroundThumbnail.dev';
import * as Authentication from 'src/components/authentication/Authentication';
import * as authenticationprops from 'src/components/authentication/authentication.props';
import * as AuthPanel from 'src/components/auth-panel/AuthPanel';
import * as authpanelprops from 'src/components/auth-panel/auth-panel.props';
import * as ArticleListing from 'src/components/article-listing/ArticleListing';
import * as articlelistingprops from 'src/components/article-listing/article-listing.props';
import * as ArticleHeader from 'src/components/article-header/ArticleHeader';
import * as articleheaderprops from 'src/components/article-header/article-header.props';
import * as articleheaderfields from 'src/components/article-header/article-header.fields';
import * as articleheaderdictionary from 'src/components/article-header/article-header.dictionary';
import * as ArticleContent from 'src/components/article-content/ArticleContent';
import * as articlecontentprops from 'src/components/article-content/article-content.props';
import * as articlecontentfields from 'src/components/article-content/article-content.fields';
import * as AnimatedSectiondev from 'src/components/animated-section/AnimatedSection.dev';
import * as animatedsectionprops from 'src/components/animated-section/animated-section.props';
import * as AlertBannerdev from 'src/components/alert-banner/AlertBanner.dev';
import * as alertbannerprops from 'src/components/alert-banner/alert-banner.props';
import * as AiFaq from 'src/components/ai-faq/AiFaq';
import * as aifaqprops from 'src/components/ai-faq/ai-faq.props';

export const componentMap = new Map<string, NextjsContentSdkComponent>([
  ['BYOCWrapper', BYOCServerWrapper],
  ['FEaaSWrapper', FEaaSServerWrapper],
  ['Form', { ...Form, componentType: 'client' }],
  ['zipcode-modal', { ...zipcodemodaldev }],
  ['VerticalImageAccordion', { ...VerticalImageAccordion, componentType: 'client' }],
  ['vertical-image-accordion', { ...verticalimageaccordionprops }],
  ['VariantContent', { ...VariantContent, componentType: 'client' }],
  ['variant-content', { ...variantcontentprops, ...variantcontentfields }],
  ['ServiceListing', { ...ServiceListing, componentType: 'client' }],
  ['service-listing', { ...servicelistingprops, ...servicelistingmodel }],
  ['ProductDetail', { ...ProductDetail, componentType: 'client' }],
  ['ProductCarousel', { ...ProductCarousel, componentType: 'client' }],
  ['product-detail', { ...productdetailprops }],
  ['product-carousel', { ...productcarouselprops }],
  ['NewsListing', { ...NewsListing, componentType: 'client' }],
  ['PhysicianListing', { ...PhysicianListing, componentType: 'client' }],
  ['PhysicianDetail', { ...PhysicianDetail }],
  ['LocationListingMap', { ...LocationListingMapdev }],
  ['LocationListing', { ...LocationListing, componentType: 'client' }],
  ['HospitalDetail', { ...HospitalDetail }],
  ['CareerListing', { ...CareerListing, componentType: 'client' }],
  ['career-listing', { ...careerlistingprops }],
  ['BioListing', { ...BioListing, componentType: 'client' }],
  ['BioDetail', { ...BioDetail, componentType: 'client' }],
  ['bio-related-content', { ...biorelatedcontent }],
  ['bio-detail', { ...biodetailprops }],
  ['BlogListing', { ...BlogListing, componentType: 'client' }],
  ['blog-listing', { ...bloglistingfacets }],
  ['SplitFeature', { ...SplitFeature }],
  ['ListingBlock', { ...ListingBlock }],
  ['LinkColumnsBand', { ...LinkColumnsBand }],
  ['IconLinkBar', { ...IconLinkBar }],
  ['HeroQuickLinks', { ...HeroQuickLinks, componentType: 'client' }],
  ['ButtonRow', { ...ButtonRow }],
  ['EventListing', { ...EventListing, componentType: 'client' }],
  ['EventDetail', { ...EventDetail, componentType: 'client' }],
  ['ProgramDetail', { ...ProgramDetail, componentType: 'client' }],
  ['MediaCanvas', { ...MediaCanvas }],
  ['HeroCarousel', { ...HeroCarousel, componentType: 'client' }],
  ['LcmcAppointmentScheduler', { ...LcmcAppointmentScheduler, componentType: 'client' }],
  ['TopicListing', { ...TopicListing }],
  ['TopicItem', { ...TopicItemdev }],
  ['topic-listing', { ...topiclistingprops }],
  ['theme-provider', { ...themeproviderdev }],
  ['ApplySiteTheme', { ...ApplySiteTheme, componentType: 'client' }],
  ['TextBannerTextTop', { ...TextBannerTextTopdev }],
  ['TextBannerDefault', { ...TextBannerDefaultdev }],
  ['TextBannerBlueTitleRight', { ...TextBannerBlueTitleRightdev }],
  ['TextBanner02', { ...TextBanner02dev }],
  ['TextBanner01', { ...TextBanner01dev }],
  ['TextBanner', { ...TextBanner, componentType: 'client' }],
  ['text-banner', { ...textbannerprops }],
  ['TestimonialCarouselItem', { ...TestimonialCarouselItem }],
  ['TestimonialCarousel', { ...TestimonialCarousel, componentType: 'client' }],
  ['testimonial-carousel', { ...testimonialcarouselprops }],
  ['TopicIconChip', { ...TopicIconChip }],
  ['Title', { ...Title }],
  ['RowSplitter', { ...RowSplitter }],
  ['RichText', { ...RichText }],
  ['Promo', { ...Promo }],
  ['PartialDesignDynamicPlaceholder', { ...PartialDesignDynamicPlaceholder }],
  ['PageContent', { ...PageContent }],
  ['NavigationMenuToggle', { ...NavigationMenuToggleclient }],
  ['NavigationList', { ...NavigationListclient }],
  ['Navigation', { ...Navigation }],
  ['LinkList', { ...LinkList, componentType: 'client' }],
  ['Image', { ...Image }],
  ['ContentBlock', { ...ContentBlock, componentType: 'client' }],
  ['Container', { ...Container }],
  ['ColumnSplitter', { ...ColumnSplitter }],
  ['ButtonNavigation', { ...ButtonNavigationclient }],
  ['SubscriptionBanner', { ...SubscriptionBanner, componentType: 'client' }],
  ['subscription-banner', { ...subscriptionbannerprops }],
  ['SubmissionFormDefault', { ...SubmissionFormDefaultdev }],
  ['SubmissionFormCentered', { ...SubmissionFormCentereddev }],
  ['SubmissionForm', { ...SubmissionForm }],
  ['submission-form', { ...submissionformprops }],
  ['StructuredData', { ...StructuredData }],
  ['SlideCarousel', { ...SlideCarouseldev }],
  ['slide-carousel', { ...slidecarouselprops }],
  ['Video', { ...Video }],
  ['version4-mega-menu', { ...version4megamenu, componentType: 'client' }],
  ['TextSlider', { ...TextSlider, componentType: 'client' }],
  ['SignupBanner', { ...SignupBanner }],
  ['ProductPageHeader', { ...ProductPageHeader, componentType: 'client' }],
  ['ProductComparison', { ...ProductComparison, componentType: 'client' }],
  ['PageHeaderST', { ...PageHeaderST }],
  ['MultiPromo', { ...MultiPromo, componentType: 'client' }],
  ['MobileMenuWrapper', { ...MobileMenuWrapper, componentType: 'client' }],
  ['MegaMenuItemWrapper', { ...MegaMenuItemWrapper, componentType: 'client' }],
  ['MegaMenuItem', { ...MegaMenuItem }],
  ['MegaMenuCascade', { ...MegaMenuCascade, componentType: 'client' }],
  ['ImageCarousel', { ...ImageCarousel, componentType: 'client' }],
  ['ImageBanner', { ...ImageBanner }],
  ['HeroST', { ...HeroST, componentType: 'client' }],
  ['HeaderSTAuthControls', { ...HeaderSTAuthControls, componentType: 'client' }],
  ['HeaderST', { ...HeaderST, componentType: 'client' }],
  ['FooterST', { ...FooterST }],
  ['FeatureBanner', { ...FeatureBanner, componentType: 'client' }],
  ['AccordionBlock', { ...AccordionBlock, componentType: 'client' }],
  ['SiteMetadata', { ...SiteMetadata }],
  ['site-metadata', { ...sitemetadataprops }],
  ['SecondaryNavigation', { ...SecondaryNavigation, componentType: 'client' }],
  ['secondary-navigation', { ...secondarynavigationprops }],
  ['SearchResults', { ...SearchResults, componentType: 'client' }],
  ['data', { ...data }],
  ['SearchExperience', { ...SearchExperienceLoadMore, ...SearchExperience, componentType: 'client' }],
  ['SitecoreSearchResults', { ...SitecoreSearchResults, componentType: 'client' }],
  ['RichTextBlock', { ...RichTextBlock }],
  ['rich-text-block', { ...richtextblockprops }],
  ['PulseAssistant', { ...PulseAssistant, componentType: 'client' }],
  ['PromoImageTitlePartialOverlay', { ...PromoImageTitlePartialOverlaydev }],
  ['PromoImageRight', { ...PromoImageRightdev }],
  ['PromoImageMiddle', { ...PromoImageMiddledev }],
  ['PromoImageLeft', { ...PromoImageLeftdev }],
  ['PromoImageDefault', { ...PromoImageDefaultdev }],
  ['PromoImage', { ...PromoImage }],
  ['promo-image', { ...promoimageprops }],
  ['PromoBlock', { ...PromoBlock }],
  ['promo-block', { ...promoblockprops }],
  ['PromoAnimatedImageRight', { ...PromoAnimatedImageRightdev }],
  ['PromoAnimatedDefault', { ...PromoAnimatedDefaultdev }],
  ['PromoAnimated', { ...PromoAnimated, componentType: 'client' }],
  ['promo-animated', { ...promoanimatedutil, ...promoanimatedprops }],
  ['ProductListingThreeUp', { ...ProductListingThreeUpdev }],
  ['ProductListingSlider', { ...ProductListingSliderdev }],
  ['ProductListingDefault', { ...ProductListingDefaultdev }],
  ['ProductListingCard', { ...ProductListingCarddev }],
  ['ProductListing', { ...ProductListing, componentType: 'client' }],
  ['product-listing', { ...productlistingprops, ...productlistingdictionary }],
  ['PortalPageDetail', { ...PortalPageDetail, componentType: 'client' }],
  ['portal-page-detail', { ...portalpagedetailprops }],
  ['PortalHubView', { ...PortalHubViewclient }],
  ['PortalHub', { ...PortalHub }],
  ['portal-hub', { ...portalhubprops }],
  ['portal', { ...portaldev }],
  ['PageHeaderFiftyFifty', { ...PageHeaderFiftyFiftydev }],
  ['PageHeaderDefault', { ...PageHeaderDefaultdev }],
  ['PageHeaderCentered', { ...PageHeaderCentereddev }],
  ['PageHeaderBlueText', { ...PageHeaderBlueTextdev }],
  ['PageHeaderBlueBackground', { ...PageHeaderBlueBackgrounddev }],
  ['PageHeader', { ...PageHeader, componentType: 'client' }],
  ['page-header', { ...pageheaderprops }],
  ['MultiPromoTabs', { ...MultiPromoTabs, componentType: 'client' }],
  ['MultiPromoTab', { ...MultiPromoTabdev }],
  ['multi-promo-tabs', { ...multipromotabsprops }],
  ['mode-toggle', { ...modetoggledev }],
  ['MediaSection', { ...MediaSectiondev }],
  ['media-section', { ...mediasectionprops }],
  ['MainNav', { ...MainNav, componentType: 'client' }],
  ['main-nav', { ...mainnavprops }],
  ['meteors', { ...meteors, componentType: 'client' }],
  ['LogoTabs', { ...LogoTabs, componentType: 'client' }],
  ['LogoItem', { ...LogoItem }],
  ['logo-tabs', { ...logotabsprops }],
  ['logo', { ...logoprops }],
  ['Logo', { ...Logodev }],
  ['world-map', { ...worldmaputils }],
  ['world-land', { ...worldlanddata }],
  ['utils', { ...utils }],
  ['LocationSearchVersion2', { ...LocationSearchVersion2dev }],
  ['LocationSearchVersion1', { ...LocationSearchVersion1dev }],
  ['LocationSearchTitleZipCentered', { ...LocationSearchTitleZipCentereddev }],
  ['LocationSearchMapTopAllCentered', { ...LocationSearchMapTopAllCentereddev }],
  ['LocationSearchMapRightTitleZipCentered', { ...LocationSearchMapRightTitleZipCentereddev }],
  ['LocationSearchMapRight', { ...LocationSearchMapRightdev }],
  ['LocationSearchItem', { ...LocationSearchItemdev }],
  ['LocationSearchDefault', { ...LocationSearchDefaultdev }],
  ['LocationSearch', { ...LocationSearch, componentType: 'client' }],
  ['location-search', { ...locationsearchprops }],
  ['location-search-item', { ...locationsearchitemprops }],
  ['location-footprint', { ...locationfootprintutils }],
  ['GoogleMap', { ...GoogleMapdev }],
  ['google-maps', { ...googlemapsprops }],
  ['FootprintWorldMap', { ...FootprintWorldMapdev }],
  ['FootprintGoogleMap', { ...FootprintGoogleMapdev }],
  ['FootprintGlobalMap', { ...FootprintGlobalMapdev }],
  ['KnowledgeListing', { ...KnowledgeListing, componentType: 'client' }],
  ['knowledge-listing', { ...knowledgelistingprops, ...knowledgelistingfields }],
  ['KnowledeVariant', { ...KnowledeVariant, componentType: 'client' }],
  ['knowlede-variant', { ...knowledevariantprops }],
  ['KmArticleContent', { ...KmArticleContent, componentType: 'client' }],
  ['km-article-content', { ...kmarticlecontentprops, ...kmarticlecontentfields }],
  ['ImageGalleryNoSpacing', { ...ImageGalleryNoSpacingdev }],
  ['ImageGalleryGrid', { ...ImageGalleryGriddev }],
  ['ImageGalleryFiftyFifty', { ...ImageGalleryFiftyFiftydev }],
  ['ImageGalleryFeaturedImage', { ...ImageGalleryFeaturedImagedev }],
  ['ImageGallery', { ...ImageGallerydev, ...ImageGallery, componentType: 'client' }],
  ['image-gallery', { ...imagegalleryprops }],
  ['nextImageSrc', { ...nextImageSrcdev }],
  ['ImageWrapper', { ...ImageWrapperdev, ...ImageWrapperclient }],
  ['ImageBlock', { ...ImageBlock }],
  ['image', { ...imageprops }],
  ['image-optimization', { ...imageoptimizationcontext }],
  ['Icon', { ...Icon, componentType: 'client' }],
  ['YoutubeIcon', { ...YoutubeIcondev }],
  ['TwitterIcon', { ...TwitterIcondev }],
  ['signal', { ...signaldev }],
  ['play', { ...playdev }],
  ['LinkedInIcon', { ...LinkedInIcondev }],
  ['line-play', { ...lineplaydev }],
  ['InternalIcon', { ...InternalIcondev }],
  ['InstagramIcon', { ...InstagramIcondev }],
  ['FileIcon', { ...FileIcondev }],
  ['FacebookIcon', { ...FacebookIcondev }],
  ['ExternalIcon', { ...ExternalIcondev }],
  ['EmailIcon', { ...EmailIcondev }],
  ['diversity', { ...diversitydev }],
  ['cross-arrows', { ...crossarrowsdev }],
  ['communities', { ...communitiesdev }],
  ['arrow-up-right', { ...arrowuprightdev }],
  ['arrow-right', { ...arrowrightdev }],
  ['arrow-left', { ...arrowleftdev }],
  ['HtmlSnippetBlock', { ...HtmlSnippetBlock, componentType: 'client' }],
  ['html-snippet-block', { ...htmlsnippetblockprops }],
  ['HeroImageRight', { ...HeroImageRightdev }],
  ['HeroImageBottomInset', { ...HeroImageBottomInsetdev }],
  ['HeroImageBottom', { ...HeroImageBottomdev }],
  ['HeroImageBackground', { ...HeroImageBackgrounddev }],
  ['HeroDefault', { ...HeroDefaultdev }],
  ['Hero', { ...Hero, componentType: 'client' }],
  ['hero', { ...heroprops, ...herodictionary }],
  ['GlobalHeaderDefault', { ...GlobalHeaderDefaultdev }],
  ['GlobalHeaderCentered', { ...GlobalHeaderCentereddev }],
  ['GlobalHeader', { ...GlobalHeader, componentType: 'client' }],
  ['global-header', { ...globalheaderprops }],
  ['GlobalFooterDefault', { ...GlobalFooterDefaultdev }],
  ['GlobalFooterBlueCompact', { ...GlobalFooterBlueCompactdev }],
  ['GlobalFooterBlueCentered', { ...GlobalFooterBlueCentereddev }],
  ['GlobalFooterBlackLarge', { ...GlobalFooterBlackLargedev }],
  ['GlobalFooterBlackCompact', { ...GlobalFooterBlackCompactdev }],
  ['GlobalFooter', { ...GlobalFooter, componentType: 'client' }],
  ['global-footer', { ...globalfooterprops, ...globalfooterdictionary }],
  ['FooterNavigationColumn', { ...FooterNavigationColumndev, ...FooterNavigationColumn, componentType: 'client' }],
  ['ZipcodeSearchForm', { ...ZipcodeSearchFormdev }],
  ['zipcode-search-form', { ...zipcodesearchformprops }],
  ['success-compact', { ...successcompactdev }],
  ['SubmitInfoForm', { ...SubmitInfoFormdev }],
  ['submit-info-form', { ...submitinfoformprops, ...submitinfoformdictionary }],
  ['EmailSignupForm', { ...EmailSignupFormdev }],
  ['email-signup-form', { ...emailsignupformprops }],
  ['FooterNavigationCallout', { ...FooterNavigationCalloutdev }],
  ['footer-navigation-callout', { ...footernavigationcalloutprops }],
  ['floating-dock', { ...floatingdockdev }],
  ['Flex', { ...Flexdev }],
  ['FAQListing', { ...FAQListing, componentType: 'client' }],
  ['faq-listing', { ...faqlistingprops }],
  ['DownloadList', { ...DownloadList, componentType: 'client' }],
  ['download-list', { ...downloadlistprops, ...downloadlistfields }],
  ['CtaBanner', { ...CtaBanner }],
  ['cta-banner', { ...ctabannerprops }],
  ['ContentSdkRichText', { ...ContentSdkRichText }],
  ['container', { ...containerutil, ...containerprops }],
  ['ContainerFullWidth', { ...ContainerFullWidth }],
  ['container-full-width', { ...containerfullwidthprops }],
  ['ContainerFullBleed', { ...ContainerFullBleed }],
  ['container-full-bleed', { ...containerfullbleedprops }],
  ['Container7030', { ...Container7030 }],
  ['container-7030', { ...container7030props }],
  ['Container70', { ...Container70 }],
  ['container-70', { ...container70props }],
  ['Container6321', { ...Container6321 }],
  ['Container6040', { ...Container6040 }],
  ['container-6040', { ...container6040props }],
  ['Container5050', { ...Container5050 }],
  ['container-5050', { ...container5050props }],
  ['Container4060', { ...Container4060 }],
  ['container-4060', { ...container4060props }],
  ['Container3070', { ...Container3070 }],
  ['container-3070', { ...container3070props }],
  ['Container303030', { ...Container303030 }],
  ['container-303030', { ...container303030props }],
  ['Container25252525', { ...Container25252525 }],
  ['Testimonials', { ...Testimonials }],
  ['TeamSection', { ...TeamSection }],
  ['StatsSection', { ...StatsSection }],
  ['ProductsSection', { ...ProductsSection, componentType: 'client' }],
  ['PlaceholderTabs', { ...PlaceholderTabs }],
  ['NewsletterSection', { ...NewsletterSection }],
  ['logo-cloud', { ...logocloud }],
  ['Header', { ...Header, componentType: 'client' }],
  ['FeaturesSection', { ...FeaturesSection, componentType: 'client' }],
  ['FAQ', { ...FAQ, componentType: 'client' }],
  ['ContactSection', { ...ContactSection, componentType: 'client' }],
  ['CLHero', { ...CLHero }],
  ['CallToAction', { ...CallToAction }],
  ['Carousel', { ...Carousel, componentType: 'client' }],
  ['card-spotlight', { ...cardspotlightdev }],
  ['card', { ...cardprops }],
  ['Card', { ...Carddev }],
  ['ButtonComponent', { ...ButtonComponent }],
  ['Breadcrumbs', { ...Breadcrumbs }],
  ['breadcrumbs', { ...breadcrumbsprops }],
  ['BackgroundThumbnail', { ...BackgroundThumbnaildev }],
  ['Authentication', { ...Authentication, componentType: 'client' }],
  ['authentication', { ...authenticationprops }],
  ['AuthPanel', { ...AuthPanel, componentType: 'client' }],
  ['auth-panel', { ...authpanelprops }],
  ['ArticleListing', { ...ArticleListing, componentType: 'client' }],
  ['article-listing', { ...articlelistingprops }],
  ['ArticleHeader', { ...ArticleHeader, componentType: 'client' }],
  ['article-header', { ...articleheaderprops, ...articleheaderfields, ...articleheaderdictionary }],
  ['ArticleContent', { ...ArticleContent, componentType: 'client' }],
  ['article-content', { ...articlecontentprops, ...articlecontentfields }],
  ['AnimatedSection', { ...AnimatedSectiondev }],
  ['animated-section', { ...animatedsectionprops }],
  ['AlertBanner', { ...AlertBannerdev }],
  ['alert-banner', { ...alertbannerprops }],
  ['AiFaq', { ...AiFaq, componentType: 'client' }],
  ['ai-faq', { ...aifaqprops }],
]);

export default componentMap;
