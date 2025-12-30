import React, { useState } from 'react'
import { createAdvance } from '../../api'
import toast from 'react-hot-toast'
import '../Advance/NewAdvance.css'

const initialState = {
    title: '',
    description: '',
    staffName: '',
    staffEmail: '',
    staffPhone: '',
    amount: '',
    startDate: '',
    type: 'Salary Advance',
    paymentMode: 'Cash',
    remarks: ''
}

const NewAdvance = ({ onCreated }) => {
    const [form, setForm] = useState(initialState)
    const [loading, setLoading] = useState(false)

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const payload = {
                ...form,
                amount: Number(form.amount),
                startDate: form.startDate || new Date().toISOString()
            }
            const res = await createAdvance(payload)
            toast.success('Advance created successfully')
            setForm(initialState)
            onCreated?.(res.data)
        } catch (err) {
            toast.error(err?.response?.data?.msg || 'Create failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="advance-card-wrapper my-3">
            <div className="card shadow-sm advance-card">
                <div className="card-header bg-primary text-white">
                    <h5 className="mb-0">Create Advance</h5>
                </div>

                <div className="card-body">
                    <form onSubmit={handleSubmit} className="row g-3">

                        <div className="col-12">
                            <label className="form-label">Advance Title</label>
                            <input
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                className="form-control w-100"
                                required
                            />
                        </div>

                        <div className="col-12">
                            <label className="form-label">Description</label>
                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                className="form-control w-100"
                                rows={2}
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Staff Name</label>
                            <input
                                name="staffName"
                                value={form.staffName}
                                onChange={handleChange}
                                className="form-control w-100"
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Staff Email</label>
                            <input
                                type="email"
                                name="staffEmail"
                                value={form.staffEmail}
                                onChange={handleChange}
                                className="form-control w-100"
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Staff Phone</label>
                            <input
                                type="tel"
                                name="staffPhone"
                                value={form.staffPhone}
                                onChange={handleChange}
                                className="form-control w-100"
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Advance Amount</label>
                            <input
                                type="number"
                                name="amount"
                                value={form.amount}
                                onChange={handleChange}
                                className="form-control w-100"
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Start Date</label>
                            <input
                                type="date"
                                name="startDate"
                                value={form.startDate}
                                onChange={handleChange}
                                className="form-control w-100"
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Advance Type</label>
                            <select
                                name="type"
                                value={form.type}
                                onChange={handleChange}
                                className="form-select w-100"
                            >
                                <option>Salary Advance</option>
                                <option>Expense Advance</option>
                            </select>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Payment Mode</label>
                            <select
                                name="paymentMode"
                                value={form.paymentMode}
                                onChange={handleChange}
                                className="form-select w-100"
                            >
                                <option>Cash</option>
                                <option>Bank</option>
                                <option>Online</option>
                            </select>
                        </div>

                        <div className="col-12">
                            <label className="form-label">Remarks</label>
                            <textarea
                                name="remarks"
                                value={form.remarks}
                                onChange={handleChange}
                                className="form-control w-100"
                                rows={2}
                            />
                        </div>

                        <div className="col-12 d-flex justify-content-end gap-2">
                            <button
                                type="reset"
                                className="btn btn-outline-secondary"
                                onClick={() => setForm(initialState)}
                            >
                                Reset
                            </button>

                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={loading}
                            >
                                {loading ? 'Creating...' : 'Create Advance'}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    )
}

export default NewAdvance
