import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar({ currentUser }) {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const mainLinks = [
        {
            name: "Tourist Places",
            path: "/tourist-places",
            icon: "â—Ž"
        },
        {
            name: "AI Travel Assistant",
            path: "/ai-assistant",
            icon: "âœ§"
        }
    ];

    const accountLinks = [
        {
            name: "Create Listing",
            path: "/listings/new",
            icon: "+"
        },
        {
            name: "My Listings",
            path: "/my-listings",
            icon: "â–¤"
        },
        {
            name: "My Bookings",
            path: "/my-bookings",
            icon: "â–£"
        },
        {
            name: "My Payments",
            path: "/my-payments",
            icon: "â‚¹"
        },
        {
            name: "Owner Bookings",
            path: "/owner/bookings",
            icon: "â—·"
        }
    ];

    const closeMobileMenu = () => {
        setMobileOpen(false);
    };

    const renderLinks = (links) =>
        links.map((link) => (
            <NavLink
                key={link.path}
                to={link.path}
                end={link.end}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                    `sidebar-link ${isActive ? "active" : ""}`
                }
                title={collapsed ? link.name : ""}
            >
                <span className="sidebar-icon">
                    {link.icon}
                </span>

                <span className="sidebar-label">
                    {link.name}
                </span>
            </NavLink>
        ));

    return (
        <>
            <button
                className="sidebar-mobile-toggle"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle navigation"
            >
                â˜°
            </button>

            {mobileOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={closeMobileMenu}
                />
            )}

            <aside
                className={`sidebar
                    ${collapsed ? "collapsed" : ""}
                    ${mobileOpen ? "mobile-open" : ""}
                `}
            >
                <div className="sidebar-header">

                    <span className="sidebar-title">
                        Navigation
                    </span>

                    <button
                        className="sidebar-collapse-button"
                        onClick={() => setCollapsed(!collapsed)}
                        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    >
                        {collapsed ? "Â»" : "Â«"}
                    </button>

                    <button
                        className="sidebar-mobile-close"
                        onClick={closeMobileMenu}
                        aria-label="Close navigation"
                    >
                        Ã—
                    </button>

                </div>

                <div className="sidebar-content">

                    <div className="sidebar-section">
                        <p className="sidebar-section-title">
                            Explore
                        </p>

                        {renderLinks(mainLinks)}
                    </div>

                    {currentUser && (
                        <div className="sidebar-section">

                            <p className="sidebar-section-title">
                                My Account
                            </p>

                            {renderLinks(accountLinks)}

                        </div>
                    )}

                </div>

                <div className="sidebar-footer">

                    <span className="sidebar-footer-icon">
                        âœ¦
                    </span>

                    <span className="sidebar-footer-text">
                        Stayora Travel
                    </span>

                </div>

            </aside>
        </>
    );
}

export default Sidebar;