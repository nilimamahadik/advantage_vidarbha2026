import React, { useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { message } from "antd";
import { useAuth } from "@/context/AuthContext.jsx";
import MainLayout from "@/components/layout/MainLayout.jsx";
import SuperAdminDashboard from "@/components/dashboards/SuperAdminDashboard.jsx";
import OrganizerDashboard from "@/components/dashboards/OrganizerDashboard.jsx";
import ExhibitorDashboard from "@/components/dashboards/ExhibitorDashboard.jsx";
import VisitorDashboard from "@/components/dashboards/VisitorDashboard.jsx";
import SponsorDashboard from "@/components/dashboards/SponsorDashboard.jsx";
import SpeakerDashboard from "@/components/dashboards/SpeakerDashboard.jsx";
import VendorDashboard from "@/components/dashboards/VendorDashboard.jsx";
import EventBuilder from "@/components/organizer/EventBuilder.jsx";
import HallsZonesManager from "@/components/organizer/HallsZonesManager.jsx";
import FloorBoothManagement from "@/components/organizer/FloorBoothManagement.jsx";
import ExhibitorManagement from "@/components/organizer/ExhibitorManagement.jsx";
import VisitorManagement from "@/components/organizer/VisitorManagement.jsx";
import SponsorManagement from "@/components/organizer/SponsorManagement.jsx";
import SpeakerManagement from "@/components/organizer/SpeakerManagement.jsx";
import VendorManagement from "@/components/organizer/VendorManagement.jsx";
import EventManagement from "@/components/organizer/EventManagement.jsx";
import AnalyticsDashboard from "@/components/organizer/AnalyticsDashboard.jsx";
import BadgePrinting from "@/components/organizer/BadgePrinting.jsx";
import PackageManagement from "@/components/organizer/PackageManagement.jsx";
import AccommodationManagement from "@/components/organizer/AccommodationManagement.jsx";
import ContentManagement from "@/components/organizer/ContentManagement.jsx";
import FeedbackSurveys from "@/components/organizer/FeedbackSurveys.jsx";
import ExhibitorForms from "@/components/exhibitor/ExhibitorForms.jsx";
import ExhibitorProfile from "@/components/exhibitor/ExhibitorProfile.jsx";
import BoothBooking from "@/components/exhibitor/BoothBooking.jsx";
import LeadManagement from "@/components/exhibitor/LeadManagement.jsx";
import SponsorshipPackages from "@/components/sponsor/SponsorshipPackages.jsx";
import VendorAssignments from "@/components/vendor/VendorAssignments.jsx";
import OrganizerManagement from "@/components/superadmin/OrganizerManagement.jsx";
import SuperAdminUserManagement from "@/components/superadmin/UserManagement.jsx";
import OrganizerUserManagement from "@/components/organizer/UserManagement.jsx";
import ExhibitorUserManagement from "@/components/exhibitor/UserManagement.jsx";
import AuditLog from "@/components/superadmin/AuditLog.jsx";
import HelpTicketManagement from "@/components/superadmin/HelpTicketManagement.jsx";
import DataManagement from "@/components/superadmin/DataManagement.jsx";
import OrganizerHelpTickets from "@/components/organizer/OrganizerHelpTickets.jsx";
import ExhibitorHelpTickets from "@/components/exhibitor/ExhibitorHelpTickets.jsx";
import SponsorHelpTickets from "@/components/sponsor/SponsorHelpTickets.jsx";
import VisitorHelpTickets from "@/components/visitor/VisitorHelpTickets.jsx";
import SpeakerHelpTickets from "@/components/dashboards/SpeakerHelpTickets.jsx";
import VendorHelpTickets from "@/components/vendor/VendorHelpTickets.jsx";
import AccessControlManagement from "../components/AccessControl/control";

const AppContent = () => {
  const { user, halls, booths, updateHalls, updateBooths } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Get active key from URL path
  const getActiveKey = () => {
    const path = location.pathname
      .replace("/dashboard/", "")
      .replace("/dashboard", "");
    return path || "dashboard";
  };

  const activeKey = getActiveKey();

  const handleMenuSelect = (key) => {
    if (key === "dashboard") {
      navigate("/dashboard");
    } else {
      navigate(`/dashboard/${key}`);
    }
  };

  // Dashboard Routes Component
  const DashboardRoutes = () => {
    console.log("DashboardRoutes - Current user role:", user?.role); // Debug

    switch (user?.role) {
      case "super_admin":
      case "superadmin":
        return <SuperAdminDashboard />;
      case "organizer":
        return <OrganizerDashboard />;
      case "exhibitor":
        return (
          <ExhibitorDashboard
            onNavigate={(key) => navigate(`/dashboard/${key}`)}
          />
        );
      case "visitor":
        return <VisitorDashboard />;
      case "sponsor":
        return <SponsorDashboard />;
      case "speaker":
        return <SpeakerDashboard />;
      case "vendor":
        return <VendorDashboard />;
      default:
        console.warn("Unknown or missing user role:", user?.role);
        return (
          <div style={{ padding: 40, textAlign: "center" }}>
            <h2>Welcome to Advantage Vidarbha</h2>
            <p>User role: {user?.role || "Not set"}</p>
            <p>Unable to determine dashboard type. Please contact support.</p>
          </div>
        );
    }
  };

  return (
    <MainLayout activeKey={activeKey} onMenuSelect={handleMenuSelect}>
      <Routes>
        <Route path="/" element={<DashboardRoutes />} />

        {/* Super Admin Routes */}
        {user?.role === "super_admin" && (
          <>
            <Route path="/organizers" element={<OrganizerManagement />} />
            <Route
              path="/user-management"
              element={<SuperAdminUserManagement />}
            />
            <Route path="/audit-log" element={<AuditLog />} />
            <Route path="/support-tickets" element={<HelpTicketManagement />} />
            <Route path="/data-management" element={<DataManagement />} />
          </>
        )}

        {/* Organizer & Super Admin Routes */}
        {(user?.role === "organizer" || user?.role === "super_admin") && (
          <>
            <Route
              path="/access-control"
              element={<AccessControlManagement />}
            />
            {user?.role === "organizer" && (
              <Route path="/help-tickets" element={<OrganizerHelpTickets />} />
            )}
            <Route
              path="/event-builder"
              element={
                <EventBuilder
                  onComplete={(data) => {
                    console.log("Event created:", data);
                    navigate("/dashboard");
                  }}
                />
              }
            />
            <Route
              path="/halls-zones"
              element={
                <HallsZonesManager halls={halls} onChange={updateHalls} />
              }
            />
            <Route
              path="/floor-booths"
              element={
                <FloorBoothManagement
                  halls={halls}
                  booths={booths}
                  onBoothsChange={updateBooths}
                />
              }
            />
            <Route path="/exhibitors" element={<ExhibitorManagement />} />
            <Route path="/visitors" element={<VisitorManagement />} />
            <Route path="/sponsors" element={<SponsorManagement />} />
            <Route path="/speakers" element={<SpeakerManagement />} />
            <Route path="/vendors" element={<VendorManagement />} />
            <Route path="/events" element={<EventManagement />} />
            <Route path="/analytics" element={<AnalyticsDashboard />} />
            <Route path="/badge-printing" element={<BadgePrinting />} />
            <Route path="/package-management" element={<PackageManagement />} />
            <Route
              path="/accommodation"
              element={<AccommodationManagement />}
            />
            <Route path="/content-management" element={<ContentManagement />} />
            <Route path="/feedback-surveys" element={<FeedbackSurveys />} />
          </>
        )}

        {/* Exhibitor Routes */}
        {user?.role === "exhibitor" && (
          <>
            <Route
              path="/user-management"
              element={<ExhibitorUserManagement />}
            />
            <Route path="/forms" element={<ExhibitorForms />} />
            <Route
              path="/my-profile"
              element={
                <ExhibitorProfile
                  onNavigate={(key) => navigate(`/dashboard/${key}`)}
                />
              }
            />
            <Route
              path="/booth-booking"
              element={
                <BoothBooking
                  halls={halls}
                  booths={booths}
                  onBoothInterest={(boothId) => {
                    console.log("Interest shown in booth:", boothId);
                    const updatedBooths = booths.map((b) =>
                      b.id === boothId ? { ...b, status: "interested" } : b
                    );
                    updateBooths(updatedBooths);
                  }}
                />
              }
            />
            <Route path="/leads" element={<LeadManagement />} />
            <Route path="/help-tickets" element={<ExhibitorHelpTickets />} />
          </>
        )}

        {/* Sponsor Routes */}
        {user?.role === "sponsor" && (
          <>
            <Route
              path="/packages"
              element={
                <SponsorshipPackages
                  onShowInterest={(packageId) => {
                    console.log("Interest shown in package:", packageId);
                    message.success(
                      "Your interest has been recorded. Our team will contact you soon!"
                    );
                  }}
                />
              }
            />
            <Route path="/help-tickets" element={<SponsorHelpTickets />} />
          </>
        )}

        {/* Visitor Routes */}
        {user?.role === "visitor" && (
          <>
            <Route path="/help-tickets" element={<VisitorHelpTickets />} />
          </>
        )}

        {/* Vendor Routes */}
        {user?.role === "vendor" && (
          <>
            <Route path="/assignments" element={<VendorAssignments />} />
            <Route path="/help-tickets" element={<VendorHelpTickets />} />
          </>
        )}

        {/* Speaker Routes */}
        {user?.role === "speaker" && (
          <>
            <Route path="/help-tickets" element={<SpeakerHelpTickets />} />
          </>
        )}

        {/* Catch-all route for unimplemented modules */}
        <Route
          path="*"
          element={
            <div style={{ padding: 40, textAlign: "center", color: "#888" }}>
              <h2>
                {activeKey
                  .replace(/-/g, " ")
                  .replace(/\b\w/g, (l) => l.toUpperCase())}{" "}
                Module
              </h2>
              <p>
                This module is ready for implementation. Select Dashboard to
                return.
              </p>
            </div>
          }
        />
      </Routes>
    </MainLayout>
  );
};

const Index = () => {
  return <AppContent />;
};

export default Index;
