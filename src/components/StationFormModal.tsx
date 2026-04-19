import { useEffect } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { stationStatuses, type Station, type StationPayload } from "../types/station";

const stationSchema = z.object({
  stationName: z.string().trim().min(1, "Station name is required"),
  address: z.string().trim().min(1, "Address is required"),
  pinCode: z.string().regex(/^\d{6}$/, "Pin code must be exactly 6 digits"),
  connectorType: z.string().trim().min(1, "Connector type is required"),
  status: z.enum(["Operational", "Maintenance", "Inactive"]),
  imageUrl: z.string().url("Enter a valid image URL"),
  locationLink: z.string().url("Enter a valid location link"),
});

type StationFormValues = z.infer<typeof stationSchema>;

type StationFormModalProps = {
  isOpen: boolean;
  station: Station | null;
  isSubmitting: boolean;
  backendErrors: string[];
  onClose: () => void;
  onSubmit: (payload: StationPayload) => Promise<void>;
};

const emptyValues: StationFormValues = {
  stationName: "",
  address: "",
  pinCode: "",
  connectorType: "",
  status: "Operational",
  imageUrl: "",
  locationLink: "",
};

const StationFormModal = ({
  isOpen,
  station,
  isSubmitting,
  backendErrors,
  onClose,
  onSubmit,
}: StationFormModalProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<StationFormValues>({
    resolver: zodResolver(stationSchema),
    defaultValues: emptyValues,
  });

  useEffect(() => {
    if (station) {
      reset({
        stationName: station.stationName,
        address: station.address,
        pinCode: station.pinCode,
        connectorType: station.connectorType,
        status: station.status,
        imageUrl: station.imageUrl,
        locationLink: station.locationLink,
      });
    } else {
      reset(emptyValues);
    }
  }, [reset, station]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal__header">
          <div>
            <p className="modal__eyebrow">Admin Form</p>
            <h2 className="modal__title">{station ? "Update station" : "Create station"}</h2>
          </div>
          <button className="modal__close" type="button" onClick={onClose}>
            Close
          </button>
        </div>

        {backendErrors.length > 0 ? (
          <div className="modal__errors">
            {backendErrors.map((msg) => (
              <p key={msg}>{msg}</p>
            ))}
          </div>
        ) : null}

        <form
          className="modal__form"
          onSubmit={handleSubmit(async (values) => {
            await onSubmit(values);
          })}
        >
          <label className="modal__field">
            <span className="modal__label">Station Name</span>
            <input className="modal__input" {...register("stationName")} />
            <p className="modal__error">{errors.stationName?.message}</p>
          </label>

          <label className="modal__field">
            <span className="modal__label">Pin Code</span>
            <input className="modal__input" {...register("pinCode")} />
            <p className="modal__error">{errors.pinCode?.message}</p>
          </label>

          <label className="modal__field modal__field--wide">
            <span className="modal__label">Address</span>
            <input className="modal__input" {...register("address")} />
            <p className="modal__error">{errors.address?.message}</p>
          </label>

          <label className="modal__field">
            <span className="modal__label">Connector Type</span>
            <input className="modal__input" {...register("connectorType")} />
            <p className="modal__error">{errors.connectorType?.message}</p>
          </label>

          <label className="modal__field">
            <span className="modal__label">Status</span>
            <select className="modal__select" {...register("status")}>
              {stationStatuses
                .filter((s) => s !== "All")
                .map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
            </select>
            <p className="modal__error">{errors.status?.message}</p>
          </label>

          <label className="modal__field">
            <span className="modal__label">Image URL</span>
            <input className="modal__input" {...register("imageUrl")} />
            <p className="modal__error">{errors.imageUrl?.message}</p>
          </label>

          <label className="modal__field">
            <span className="modal__label">Location Link</span>
            <input className="modal__input" {...register("locationLink")} />
            <p className="modal__error">{errors.locationLink?.message}</p>
          </label>

          <div className="modal__actions">
            <button className="modal__btn modal__btn--ghost" type="button" onClick={onClose}>
              Cancel
            </button>
            <button
              className="modal__btn modal__btn--primary"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving..." : station ? "Update Station" : "Create Station"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StationFormModal;
