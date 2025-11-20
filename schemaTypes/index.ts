import {postType} from './postType'
import curry from './curry'
import { SchemaTypeDefinition } from 'sanity'

export const schemaTypes: SchemaTypeDefinition[] = [
  postType, 
  curry, // <--- MUST BE ADDED TO THE ARRAY!
]