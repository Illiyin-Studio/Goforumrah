import Layout from "@/components/layout";
import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/layout";
import { callAPI } from "@/lib/axiosHelper";
import LoadingOverlay from "@/components/loadingOverlay";

export default function AdminPrice() {
    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        CommisionRate: 0,
        ProcessingFee: 0,
        SalesMarketing: 0,
        ProfitMargin: 0,
        SellingRate: 0
    })

    // console.log('form data', formData);

    const getPriceData = async () => {
        try {
            const { data, ok, error } = await callAPI(
                '/hotel-price-calculation/show',
                'POST',
                { id_price_calculation: 1 },
                true
            )

            if (ok && data) {
                setFormData({
                    CommisionRate: data.commission_rate,
                    ProcessingFee: data.processing_fee_rate,
                    SalesMarketing: data.sales_marketing_cost_rate,
                    ProfitMargin: data.profit_margin_rate,
                    SellingRate: data.selling_rate_discount
                })
            }

            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('error', error);
        }
    }


    const handleEdit = () => {
        setEditMode(true);
    }

    const handleCancel = () => {
        setEditMode(false);
        getPriceData()
    }

    const handleSaveChanges = async () => {
        setLoading(true)
        try {
            const { data, ok } = await callAPI(
                '/hotel-price-calculation/store',
                'POST',
                {
                    id_price_calculation: 1,
                    commission_rate: formData.CommisionRate,
                    processing_fee_rate: formData.ProcessingFee,
                    sales_marketing_cost_rate: formData.SalesMarketing,
                    profit_margin_rate: formData.ProfitMargin,
                    selling_rate_discount: formData.SellingRate
                },
                true
            )

            if (ok && data) {
                setEditMode(false);
                getPriceData()
            }
        } catch (error) {
            setLoading(false)
            console.log('error', error);
        }
    }

    useEffect(() => {
        getPriceData()
    }, [])

    return (
        <Layout>
            <AdminLayout pageTitle="Price">
                <div className="admin-partner__detail w-50">
                    <div className="">
                        <div className="admin-partner__fleet-card">
                            <div className="admin-partner__fleet-card--header">
                                <h5>Set Pricing</h5>
                                {editMode ? (
                                    <>
                                        <div className="d-flex gap-2">
                                            <button type="button" className="btn btn-md btn-outline-danger" onClick={() => handleCancel()}>Cancel</button>
                                            <button type="button" className="btn btn-md btn-outline-success" onClick={() => handleSaveChanges()}>Save Changes</button>
                                        </div>
                                    </>
                                ) : (
                                    <button type="button" className="btn btn-md btn-outline-success" onClick={() => handleEdit()}>Edit</button>
                                )}
                            </div>
                            {loading
                                ? <LoadingOverlay />
                                : <>
                                    <div className="admin-partner__fleet-body d-flex row">
                                        <div className="admin-partner__fleet-body-block">
                                            <label htmlFor="CommisionRate">Commision rate</label>
                                            <div className="input-group">
                                                <span className="input-group-text" id="commisionRate">%</span>
                                                <input
                                                    name="commisionRate"
                                                    id="commisionRate"
                                                    type="number"
                                                    className="form-control goform-input"
                                                    placeholder="0"
                                                    style={{ opacity: editMode ? '' : '0.6' }}
                                                    disabled={!editMode}
                                                    value={formData.CommisionRate}
                                                    onChange={(e) => setFormData({ ...formData, CommisionRate: parseFloat(e.target.value) })}
                                                />
                                            </div>
                                        </div>
                                        <div className="admin-partner__fleet-body-block">
                                            <label htmlFor="ProcessingFee">Processing fee rate</label>
                                            <div className="input-group">
                                                <span className="input-group-text" id="processingFee">%</span>
                                                <input
                                                    name="processingFee"
                                                    id="processingFee"
                                                    type="number"
                                                    className="form-control goform-input"
                                                    placeholder="0"
                                                    style={{ opacity: editMode ? '' : '0.6' }}
                                                    disabled={!editMode}
                                                    value={formData.ProcessingFee}
                                                    onChange={(e) => setFormData({ ...formData, ProcessingFee: parseFloat(e.target.value) })}
                                                />
                                            </div>
                                        </div>
                                        <div className="admin-partner__fleet-body-block">
                                            <label htmlFor="SalesMarketing">Sales marketing cost rate</label>
                                            <div className="input-group">
                                                <span className="input-group-text" id="salesMarketing">%</span>
                                                <input
                                                    name="salesMarketing"
                                                    id="salesMarketing"
                                                    type="number"
                                                    className="form-control goform-input"
                                                    placeholder="0"
                                                    style={{ opacity: editMode ? '' : '0.6' }}
                                                    disabled={!editMode}
                                                    value={formData.SalesMarketing}
                                                    onChange={(e) => setFormData({ ...formData, SalesMarketing: parseFloat(e.target.value) })}
                                                />
                                            </div>
                                        </div>
                                        <div className="admin-partner__fleet-body-block">
                                            <label htmlFor="ProfitMargin">Profit margin rate</label>
                                            <div className="input-group">
                                                <span className="input-group-text" id="ProfitMargin">%</span>
                                                <input
                                                    name="ProfitMargin"
                                                    id="ProfitMargin"
                                                    type="number"
                                                    className="form-control goform-input"
                                                    placeholder="0"
                                                    style={{ opacity: editMode ? '' : '0.6' }}
                                                    disabled={!editMode}
                                                    value={formData.ProfitMargin}
                                                    onChange={(e) => setFormData({ ...formData, ProfitMargin: parseFloat(e.target.value) })}
                                                />
                                            </div>
                                        </div>
                                        <div className="admin-partner__fleet-body-block">
                                            <label htmlFor="SellingRate">Selling rate discount</label>
                                            <div className="input-group">
                                                <span className="input-group-text" id="SellingRate">%</span>
                                                <input
                                                    name="SellingRate"
                                                    id="SellingRate"
                                                    type="number"
                                                    className="form-control goform-input"
                                                    placeholder="0"
                                                    style={{ opacity: editMode ? '' : '0.6' }}
                                                    disabled={!editMode}
                                                    value={formData.SellingRate}
                                                    onChange={(e) => setFormData({ ...formData, SellingRate: parseFloat(e.target.value) })}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </>
                            }
                        </div>
                    </div>
                </div>

            </AdminLayout>
        </Layout>
    )
}