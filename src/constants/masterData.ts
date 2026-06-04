// src/constants/masterDataCodes.ts

/**
 * Master Data Codes - Centralized constants for all master data references
 * These codes and IDs should match your database master_data table
 */

// ── DESIGNATION CODES ────────────────────────────────────────

export const DESIGNATION_CODES = {
    ADMIN: {
        code: 'DESIGNATION.ADMIN',
        id: '58e257d0-2d89-40a7-8d84-896ac0594998',
    },
    BLOCK_COORDINATOR: {
        code: 'DESIGNATION.BLOCK_COORDINATOR',
        id: 'dffcb806-9e7d-42fe-8d51-af883150bfa3',
    },
    DISTRICT_COORDINATOR: {
        code: 'DESIGNATION.DISTRICT_COORDINATOR',
        id: 'dffcb806-9e7d-42fe-8d51-af883150bfa3',
    },
    STATE_COORDINATOR: {
        code: 'DESIGNATION.STATE_COORDINATOR',
        id: '6839f5ae-60f3-4efb-a2ff-198b12bdbe68',
    },
    MBT_COORDINATOR: {
        code: 'DESIGNATION.MBT_COORDINATOR',
        id: 'e9276c7b-e3b9-473d-a2a1-a7f9b725a1a9',
    },
    CLUSTER_SUPERVISOR: {
        code: 'DESIGNATION.CLUSTER_SUPERVISOR_(CS)',
        id: 'b55c43ac-4e6f-4deb-9f34-955c6f6961ef',
    },
    COMMUNITY_RESOURCE_PERSON: {
        code: 'DESIGNATION.COMMUNITY_RESOURCE_PERSON_(CRP)',
        id: 'd6f44f24-3145-4fd0-914e-e9bc7d3ad5e4',
    },
} as const

// ── DEPARTMENT CODES ────────────────────────────────────────

export const DEPARTMENT_CODES = {
    BAMBOO_FIELD_TEAM: {
        code: 'DEPARTMENT.BAMBOO_FIELD_TEAM',
        id: '4cbe92e7-048e-4e82-b46e-65b964cae982',
    },
    BAMBOO_OPERATIONS: {
        code: 'DEPARTMENT.BAMBOO_OPERATIONS',
        id: 'b6566def-ec9b-4978-877e-7c34a2d4c0bf',
    },
} as const

// ── REGION CODES ────────────────────────────────────────────

export const REGION_CODES = {
    BLOCK: {
        code: 'REGION_BLOCK',
        id: '5994',
    },
} as const

// ── CONTACT TYPE CODES ──────────────────────────────────────

export const CONTACT_TYPE_CODES = {
    MOBILE: {
        code: 'CONTACT_TYPE.MOBILE',
        id: '4476525', // Replace with actual ID from your DB
    },
    EMAIL: {
        code: 'CONTACT_TYPE.MAIL',
        id: '4476528', // Replace with actual ID from your DB
    },
} as const

// ── USER TYPE CODES ─────────────────────────────────────────

export const USER_TYPE_CODES = {
    USER: {
        code: 'USER_TYPE.USER',
        id: '4738652', // Replace with actual ID from your DB
    },
    ADMIN: {
        code: 'USER_TYPE.ADMIN',
        id: 'admin-type-id', // Replace with actual ID from your DB
    },
} as const

// ── ADDRESS TYPE CODES ──────────────────────────────────────

export const ADDRESS_TYPE_CODES = {
    CORRESPONDENCE: {
        code: 'PERSON_ADDRESS_TYPE.CORRESPONDENCE',
        id: '4476893', // Replace with actual ID from your DB
    },
    OFFICE: {
        code: 'ADDRESS_TYPE.OFFICE',
        id: 'office-type-id', // Replace with actual ID from your DB
    },
} as const

// ── COUNTRY CODES ───────────────────────────────────────────

export const COUNTRY_CODES = {
    INDIA: {
        code: 'COUNTRY.INDIA',
        id: '4484033',
    },
} as const

// ── COMBINED MASTER DATA CODES ──────────────────────────────

export const MASTER_DATA_CODES = {
    ...DESIGNATION_CODES,
    ...DEPARTMENT_CODES,
    ...REGION_CODES,
    ...CONTACT_TYPE_CODES,
    ...USER_TYPE_CODES,
    ...ADDRESS_TYPE_CODES,
    ...COUNTRY_CODES,
} as const

// ── TYPE DEFINITIONS ────────────────────────────────────────

export type MasterDataCode = typeof MASTER_DATA_CODES[keyof typeof MASTER_DATA_CODES]
export type DesignationCode = typeof DESIGNATION_CODES[keyof typeof DESIGNATION_CODES]
export type DepartmentCode = typeof DEPARTMENT_CODES[keyof typeof DEPARTMENT_CODES]
export type ContactTypeCode = typeof CONTACT_TYPE_CODES[keyof typeof CONTACT_TYPE_CODES]
export type UserTypeCode = typeof USER_TYPE_CODES[keyof typeof USER_TYPE_CODES]
export type AddressTypeCode = typeof ADDRESS_TYPE_CODES[keyof typeof ADDRESS_TYPE_CODES]
export type CountryCode = typeof COUNTRY_CODES[keyof typeof COUNTRY_CODES]

// ── HELPER FUNCTIONS ────────────────────────────────────────

/**
 * Get all master data codes as array
 */
export const getAllMasterDataCodes = (): MasterDataCode[] =>
    Object.values(MASTER_DATA_CODES)

/**
 * Get all code strings (for filtering by code)
 */
export const getMasterDataCodeStrings = (): [string, ...string[]] =>
    Object.values(MASTER_DATA_CODES).map(dg => dg.code) as [string, ...string[]]

/**
 * Get all ID strings (for filtering by id)
 */
export const getMasterDataIdStrings = (): [string, ...string[]] =>
    Object.values(MASTER_DATA_CODES).map(dg => dg.id) as [string, ...string[]]

/**
 * Get designation code by key
 */
export const getDesignationCode = (key: keyof typeof DESIGNATION_CODES): DesignationCode =>
    DESIGNATION_CODES[key]

/**
 * Get all designation codes
 */
export const getAllDesignationCodes = (): DesignationCode[] =>
    Object.values(DESIGNATION_CODES)

/**
 * Get all designation IDs
 */
export const getDesignationIds = (): string[] =>
    Object.values(DESIGNATION_CODES).map(d => d.id)

/**
 * Get designation code by ID
 */
//   export const getDesignationByIdHeck if it actually matches the designationCode pattern
//    */
export const findDesignationById = (id: string): DesignationCode | undefined =>
    Object.values(DESIGNATION_CODES).find(d => d.id === id)

/**
 * Get department code by key
 */
export const getDepartmentCode = (key: keyof typeof DEPARTMENT_CODES): DepartmentCode =>
    DEPARTMENT_CODES[key]

/**
 * Get all department codes
 */
export const getAllDepartmentCodes = (): DepartmentCode[] =>
    Object.values(DEPARTMENT_CODES)

/**
 * Get all department IDs
 */
export const getDepartmentIds = (): string[] =>
    Object.values(DEPARTMENT_CODES).map(d => d.id)

/**
 * Find department by ID
 */
export const findDepartmentById = (id: string): DepartmentCode | undefined =>
    Object.values(DEPARTMENT_CODES).find(d => d.id === id)

/**
 * Check if designation exists
 */
export const designationExists = (id: string): boolean =>
    Object.values(DESIGNATION_CODES).some(d => d.id === id)

/**
 * Check if department exists
 */
export const departmentExists = (id: string): boolean =>
    Object.values(DEPARTMENT_CODES).some(d => d.id === id)

/**
 * Check if code string matches a designation
 */
export const isValidDesignationCode = (code: string): boolean =>
    Object.values(DESIGNATION_CODES).some(d => d.code === code)

/**
 * Check if code string matches a department
 */
export const isValidDepartmentCode = (code: string): boolean =>
    Object.values(DEPARTMENT_CODES).some(d => d.code === code)

/**
 * Get IDs for multiple designations by keys
 */
export const getDesignationIdsByKeys = (...keys: (keyof typeof DESIGNATION_CODES)[]): string[] =>
    keys.map(key => DESIGNATION_CODES[key].id)

/**
 * Get IDs for multiple departments by keys
 */
export const getDepartmentIdsByKeys = (...keys: (keyof typeof DEPARTMENT_CODES)[]): string[] =>
    keys.map(key => DEPARTMENT_CODES[key].id)

// ── VALIDATION ZOD SCHEMAS ──────────────────────────────────

import { z } from 'zod'

/**
 * Validate that a value is a valid designation ID
 */
export const DesignationIdSchema = z.enum(getDesignationIds() as [string, ...string[]])

/**
 * Validate that a value is a valid department ID
 */
export const DepartmentIdSchema = z.enum(getDepartmentIds() as [string, ...string[]])

/**
 * Validate that a value is a valid designation code
 */
export const DesignationCodeSchema = z.enum(
    Object.values(DESIGNATION_CODES).map(d => d.code) as [string, ...string[]]
)

/**
 * Validate that a value is a valid department code
 */
export const DepartmentCodeSchema = z.enum(
    Object.values(DEPARTMENT_CODES).map(d => d.code) as [string, ...string[]]
)

// ── EXPORT ALL CODES ────────────────────────────────────────

export const ALL_CODES = {
    designations: DESIGNATION_CODES,
    departments: DEPARTMENT_CODES,
    regions: REGION_CODES,
    contactTypes: CONTACT_TYPE_CODES,
    userTypes: USER_TYPE_CODES,
    addressTypes: ADDRESS_TYPE_CODES,
    countries: COUNTRY_CODES,
} as const