import FormSection from "@/components/FormSection";
import {
  BUSINESS_FOCUS_OPTIONS,
  BUSINESS_TYPE_OPTIONS,
  CUSTOMER_TYPE_OPTIONS,
  INDUSTRY_OPTIONS,
  OPERATING_AREA_OPTIONS,
  SUBCATEGORY_MAP,
} from "@/components/brand-form/constants";
import { FieldError, Label, selectStyle } from "@/components/brand-form/styles";
import type {
  BusinessFocus,
  BusinessType,
  CustomerType,
  Industry,
  OperatingArea,
} from "@/types";

interface StepOneProps {
  businessType: BusinessType;
  industry: Industry;
  subcategory: string;
  businessFocus: BusinessFocus;
  customerType: CustomerType;
  operatingArea: OperatingArea;
  errors: Record<string, string>;
  setBusinessType: (v: BusinessType) => void;
  setIndustry: (v: Industry) => void;
  setSubcategory: (v: string) => void;
  setBusinessFocus: (v: BusinessFocus) => void;
  setCustomerType: (v: CustomerType) => void;
  setOperatingArea: (v: OperatingArea) => void;
}

export default function StepOne(props: StepOneProps) {
  const {
    businessType,
    industry,
    subcategory,
    businessFocus,
    customerType,
    operatingArea,
    errors,
  } = props;

  const subcategoryOptions = SUBCATEGORY_MAP[industry] ?? [];
  const showSubcategoryInput = industry === "Other";

  return (
    <FormSection title="Step 1 — Business Basics">
      <div style={{ marginBottom: "16px" }}>
        <Label>Business Type</Label>
        <select
          value={businessType}
          onChange={(event) =>
            props.setBusinessType(event.target.value as BusinessType)
          }
          style={selectStyle}
        >
          <option value="" disabled>Select business type</option>
          {BUSINESS_TYPE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <FieldError error={errors.businessType} />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <Label>Industry</Label>
        <select
          value={industry}
          onChange={(event) =>
            props.setIndustry(event.target.value as Industry)
          }
          style={selectStyle}
        >
          <option value="" disabled>Select an industry</option>
          {INDUSTRY_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <FieldError error={errors.industry} />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <Label>Subcategory</Label>
        {showSubcategoryInput ? (
          <input
            type="text"
            value={subcategory}
            onChange={(event) => props.setSubcategory(event.target.value)}
            placeholder="Enter subcategory"
            style={selectStyle}
          />
        ) : (
          <select
            value={subcategory}
            onChange={(event) => props.setSubcategory(event.target.value)}
            style={selectStyle}
          >
            <option value="">Select a subcategory</option>
            {subcategoryOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        )}
        <FieldError error={errors.subcategory} />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <Label>Business Focus</Label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {BUSINESS_FOCUS_OPTIONS.map((option) => {
            const active = businessFocus === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => props.setBusinessFocus(option)}
                style={{
                  border: "1px solid var(--border)",
                  borderRadius: "100px",
                  padding: "6px 12px",
                  fontSize: "12px",
                  background: active
                    ? "linear-gradient(135deg, #7C3AED, #EC4899)"
                    : "rgba(124,58,237,0.04)",
                  color: active ? "#fff" : "var(--text-muted)",
                }}
              >
                {option}
              </button>
            );
          })}
        </div>
        <FieldError error={errors.businessFocus} />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <Label>Customer Type</Label>
        <select
          value={customerType}
          onChange={(event) =>
            props.setCustomerType(event.target.value as CustomerType)
          }
          style={selectStyle}
        >
          <option value="" disabled>Select customer type</option>
          {CUSTOMER_TYPE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <FieldError error={errors.customerType} />
      </div>

      <div style={{ marginBottom: "6px" }}>
        <Label>Operating Area</Label>
        <select
          value={operatingArea}
          onChange={(event) =>
            props.setOperatingArea(event.target.value as OperatingArea)
          }
          style={selectStyle}
        >
          <option value="" disabled>Select operating area</option>
          {OPERATING_AREA_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <FieldError error={errors.operatingArea} />
      </div>
    </FormSection>
  );
}
