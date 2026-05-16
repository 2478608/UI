import { render, screen } from "@testing-library/react";
import AppRouter from "../../router/AppRouter";
import { useAuth } from "../../context/AuthContext";

jest.mock("../../context/AuthContext", () => ({
  useAuth: jest.fn(),
}));
jest.mock("../../pages/auth/Login", () => () => <div>Login Page</div>);
jest.mock("../../pages/auth/VendorRegister", () => () => <div>Register Page</div>);
jest.mock("../../pages/admin/AdminDashboard", () => () => <div>Admin</div>);
jest.mock("../../pages/vendor/VendorDashboard", () => () => <div>Vendor</div>);
jest.mock("../../pages/procurement/ProcurementDashboard", () => () => <div>Procurement</div>);
jest.mock("../../pages/warehouse/WarehouseDashboard", () => () => <div>Warehouse</div>);
jest.mock("../../pages/finance/FinanceDashboard", () => () => <div>Finance</div>);
jest.mock("../../pages/compliance/ComplianceDashboard", () => () => <div>Compliance</div>);
jest.mock("../../pages/shared/NotificationsPage", () => () => <div>Notifications</div>);
jest.mock("../../pages/shared/ProfilePage", () => () => <div>Profile</div>);
jest.mock("../../components/layout/Layout", () => ({ children }) => <>{children}</>);
jest.mock("../../router/ProtectedRoute", () => ({ children }) => <>{children}</>);

describe("AppRouter", () => {
  it("renders Login page on /login", () => {
    useAuth.mockReturnValue({
      user: null, isAuthenticated: false, isLoading: false,
    });
    window.history.pushState({}, "", "/login");
    render(<AppRouter />);
    expect(screen.getByText("Login Page")).toBeInTheDocument();
  });

  it("redirects / to /admin for Admin user", () => {
    useAuth.mockReturnValue({
      user: { role: "Admin" }, isAuthenticated: true, isLoading: false,
    });
    window.history.pushState({}, "", "/");
    render(<AppRouter />);
    expect(screen.getByText("Admin")).toBeInTheDocument();
  });

  it("shows 403 on /unauthorized", () => {
    useAuth.mockReturnValue({
      user: null, isAuthenticated: false, isLoading: false,
    });
    window.history.pushState({}, "", "/unauthorized");
    render(<AppRouter />);
    expect(screen.getByText(/403/i)).toBeInTheDocument();
  });
});
